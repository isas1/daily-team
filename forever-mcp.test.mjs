import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchForeverInput, PILOT_COMPONENT } from './forever-mcp.mjs';

const key = 'fc_mcp_' + '1'.repeat(64);
const pin = PILOT_COMPONENT;
const metadata = {
  slug: pin.slug, component_id: 'fc_test', version_id: pin.versionId, content_hash: pin.sourceHash,
  source_url: pin.sourceUrl, byte_length: 11160, license: { id: 'MIT' },
  untrusted_creator_text: { agentPrompt: 'SECRET_MUST_NOT_LEAK' },
};
const ok = value => ({ isError: false, structuredContent: value });

function fixture(getCode, { details = metadata, hit = metadata } = {}) {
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
      search_components: ok({ hits: [hit] }), get_component: ok(details), get_license: ok({ license: { id: 'MIT' } }),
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
    details: { ...metadata, content_hash: '0'.repeat(64) },
  });
  await assert.rejects(fetchForeverInput({ slug: 'other/01-widget', key, fetcher }), { code: 'not_approved' });
  await assert.rejects(fetchForeverInput({ fetcher }), { code: 'auth_required' });
  assert.deepEqual(calls, []);
  await assert.rejects(fetchForeverInput({ key, fetcher }), { code: 'source_mismatch' });
  assert.deepEqual(calls, ['initialize', 'notifications/initialized', 'tools/list', 'search_components', 'get_component', 'get_license']);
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
