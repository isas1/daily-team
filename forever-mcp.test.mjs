import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fetchForeverInput, PILOT_COMPONENT, readForeverInput, validForeverPin } from './forever-mcp.mjs';

const key = 'fc_mcp_' + '1'.repeat(64);
const pin = PILOT_COMPONENT;
const metadata = {
  slug: pin.slug, component_id: 'fc_test', version_id: pin.versionId, content_hash: pin.sourceHash,
  source_url: pin.sourceUrl, byte_length: 11160, license: { id: 'MIT' },
  untrusted_creator_text: { agentPrompt: 'SECRET_MUST_NOT_LEAK' },
};
const ok = value => ({ isError: false, structuredContent: value });
const licence = { slug: pin.slug, version_id: pin.versionId, license: { id: 'MIT' } };

function fixture(getCode, { details = ok(metadata), hit = metadata, licenseResult = ok(licence) } = {}) {
  const calls = [];
  return { calls, fetcher: async (url, options) => {
    const { method, params, id } = JSON.parse(options.body);
    assert.equal(url, 'https://forevercomponents.com/mcp');
    assert.equal(options.redirect, 'error');
    assert.ok(options.signal);
    calls.push(params.name || method);
    assert.equal(options.headers.Authorization, params.name === 'get_component_code' ? 'Bearer ' + key : undefined);
    const tools = ['search_components', 'get_component', 'get_license', 'get_component_code'];
    const payload = {
      initialize: { protocolVersion: '2025-11-25', serverInfo: { name: 'forever-components' } },
      'tools/list': { tools: tools.map(name => ({ name })) },
      search_components: ok({ hits: [hit] }), get_component: details, get_license: licenseResult,
    };
    if (method === 'notifications/initialized') return new Response(null, { status: 202 });
    if (params.name === 'get_component_code') {
      assert.deepEqual(params.arguments, { version_id: pin.versionId, format: 'html' });
      return getCode(id);
    }
    return Response.json({ jsonrpc: '2.0', id, result: payload[params.name || method] });
  } };
}

test('Forever preflight checks approval, credentials and metadata before spending a copy', async () => {
  const { calls, fetcher } = fixture(() => assert.fail('must not fetch code'), {
    details: ok({ ...metadata, content_hash: '0'.repeat(64) }),
  });
  await assert.rejects(fetchForeverInput({ slug: 'other/01-widget', key, fetcher }), { code: 'not_approved' });
  await assert.rejects(fetchForeverInput({ fetcher }), { code: 'auth_required' });
  assert.deepEqual(calls, []);
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'source_mismatch' });
  assert.deepEqual(calls, ['initialize', 'notifications/initialized', 'tools/list', 'search_components', 'get_component']);
});

test('Forever code quota is typed and never retried or echoed', async () => {
  const { calls, fetcher } = fixture(id => Response.json({
    jsonrpc: '2.0', id, result: { isError: true, structuredContent: { error: { code: 'DAILY_LIMIT', message: key } } },
  }));
  await assert.rejects(fetchForeverInput({ key, fetcher }), error => error.code === 'quota_exceeded' && !error.message.includes(key));
  assert.equal(calls.filter(call => call === 'get_component_code').length, 1);
});

test('Forever retries a timed-out pull on the same pin and rejects a truncated result', async () => {
  let count = 0;
  const { calls, fetcher } = fixture(id => {
    if (++count === 1) throw new DOMException('timeout', 'TimeoutError');
    return Response.json({ jsonrpc: '2.0', id, result: ok({ ...metadata, truncated: true }) });
  });
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'source_mismatch' });
  assert.equal(calls.filter(call => call === 'get_component_code').length, 2);
});

test('Forever retries a timeout after the response headers on the same pin', async () => {
  let count = 0;
  const { calls, fetcher } = fixture(() => {
    if (++count === 2) return new Response(null, { status: 429 });
    return new Response(new ReadableStream({
      start(controller) { controller.error(new DOMException('body timeout', 'TimeoutError')); },
    }), { headers: { 'Content-Type': 'application/json' } });
  });
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'quota_exceeded' });
  assert.equal(calls.filter(call => call === 'get_component_code').length, 2);
});

test('Forever license response must apply to the pinned release before a code pull', async () => {
  const { calls, fetcher } = fixture(() => assert.fail('must not fetch code'), {
    licenseResult: ok({ ...licence, version_id: 'seed:ui-microinteractions/other' }),
  });
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'source_mismatch' });
  assert.equal(calls.at(-1), 'get_license');
});

test('Forever reports a removed release as not_found before a code pull', async () => {
  const { calls, fetcher } = fixture(() => assert.fail('must not fetch code'), {
    details: { isError: true, structuredContent: { error: { code: 'NOT_FOUND' } } },
  });
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'not_found' });
  assert.equal(calls.at(-1), 'get_component');
});

test('Forever cancels an oversized source response without retrying', async () => {
  let canceled = false;
  const { calls, fetcher } = fixture(() => new Response(new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array(384 * 1024 + 1)); },
    cancel() { canceled = true; },
  }), { headers: { 'Content-Type': 'application/json' } }));
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'bad_response' });
  assert.equal(canceled, true);
  assert.equal(calls.filter(call => call === 'get_component_code').length, 1);
});

test('Forever private replay accepts typed holds and rejects non-files and oversized inputs', () => {
  const dir = mkdtempSync(join(tmpdir(), 'daily-v4-forever-'));
  try {
    const file = join(dir, 'input.json');
    assert.throws(() => readForeverInput(file), { code: 'source_missing' });
    assert.throws(() => readForeverInput(dir), { code: 'source_mismatch' });
    const data = JSON.stringify({ schemaVersion: 1, hold: 'not_found' });
    writeFileSync(file, data);
    assert.throws(() => readForeverInput(file), { code: 'not_found' });
    writeFileSync(file, data.padEnd(384 * 1024 + 1));
    assert.throws(() => readForeverInput(file), { code: 'source_mismatch' });
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('Forever pin timestamps must be real dates in canonical UTC form', () => {
  const source = { ...pin, componentId: 'fc_test' };
  assert.equal(validForeverPin({ ...source, pulledAt: '2026-02-28T12:00:00.000Z' }), true);
  assert.equal(validForeverPin({ ...source, pulledAt: '2026-02-30T12:00:00.000Z' }), false);
});
