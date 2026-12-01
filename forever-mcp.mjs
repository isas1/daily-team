import { closeSync, constants, fstatSync, openSync, readFileSync, readSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { hash } from './component-pack.mjs';

const ENDPOINT = 'https://forevercomponents.com/mcp';
const PROTOCOL = '2025-11-25';
const MAX_RESPONSE = 384 * 1024;
const MAX_SOURCE = 100_000;
export const SOURCE_HOLDS = ['source_missing', 'source_mismatch', 'not_approved', 'auth_required', 'bad_response',
  'timeout', 'unavailable', 'quota_exceeded', 'not_found'];
export const PILOT_COMPONENT = Object.freeze({
  slug: 'ui-microinteractions/32-inline-edit-field',
  title: 'Inline Edit Field',
  versionId: 'seed:ui-microinteractions/32-inline-edit-field',
  sourceUrl: 'https://forevercomponents.com/components/ui-microinteractions/inline-edit-field/',
  sourceHash: '5297282cbca6882766a6a9c613da40f081a781d543b1b66debf07c16d481da43',
  license: 'MIT',
});
export const PILOT_BRIEF = 'Help a night-shift coordinator edit a handoff label in place and save a stable short key for a handoff note. Keep the last saved key when the draft is invalid or canceled.';

export class ForeverInputError extends Error {
  constructor(code) {
    super(`Forever component input: ${code}`);
    this.code = code;
  }
}

function fail(code) { throw new ForeverInputError(code); }

export function validForeverPin(pin) {
  return pin && Object.keys(pin).length === Object.keys(PILOT_COMPONENT).length + 2
    && Object.entries(PILOT_COMPONENT).every(([key, value]) => pin[key] === value)
    && typeof pin.componentId === 'string' && /^[a-z0-9:/_-]{1,160}$/i.test(pin.componentId)
    && typeof pin.pulledAt === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(pin.pulledAt)
    && Number.isFinite(Date.parse(pin.pulledAt)) && new Date(pin.pulledAt).toISOString() === pin.pulledAt;
}

export function checkedForeverInput(input) {
  if (input?.schemaVersion !== 1 || !validForeverPin(input.pin) || typeof input.html !== 'string'
      || Buffer.byteLength(input.html) > MAX_SOURCE || hash(input.html) !== input.pin.sourceHash) fail('source_mismatch');
  return { schemaVersion: 1, pin: input.pin, html: input.html };
}

export function readForeverInput(file) {
  if (!file) fail('source_missing');
  let value, fd;
  try {
    // Open once, then check the opened file and cap the bytes read even if it grows.
    fd = openSync(file, constants.O_RDONLY | constants.O_NONBLOCK);
    const info = fstatSync(fd);
    if (!info.isFile() || info.size > MAX_RESPONSE) fail('source_mismatch');
    const data = Buffer.alloc(MAX_RESPONSE + 1);
    let used = 0;
    while (used < data.length) {
      const count = readSync(fd, data, used, data.length - used, null);
      if (count === 0) break;
      used += count;
    }
    if (used > MAX_RESPONSE) fail('source_mismatch');
    value = JSON.parse(data.subarray(0, used));
  } catch (error) {
    if (error instanceof ForeverInputError) throw error;
    fail(error.code === 'ENOENT' ? 'source_missing' : 'source_mismatch');
  } finally {
    if (fd !== undefined) closeSync(fd);
  }
  if (value?.schemaVersion === 1 && SOURCE_HOLDS.includes(value.hold)) fail(value.hold);
  return checkedForeverInput(value);
}

async function responseJson(response, signal) {
  const reader = response.body?.getReader();
  if (!reader) fail('bad_response');
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_RESPONSE) { void reader.cancel().catch(() => {}); fail('bad_response'); }
      chunks.push(value);
    }
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks, size)));
  } catch (error) {
    if (error instanceof ForeverInputError) throw error;
    fail(signal.reason?.name === 'TimeoutError' || error?.name === 'TimeoutError' ? 'timeout' : 'bad_response');
  } finally { reader.releaseLock(); }
}

function toolError(code) {
  if (['AUTH_REQUIRED', 'FORBIDDEN_KEYLESS_CODE'].includes(code)) fail('auth_required');
  if (['COPY_QUOTA_EXCEEDED', 'DAILY_LIMIT', 'RATE_LIMITED'].includes(code)) fail('quota_exceeded');
  if (code === 'UNAVAILABLE') fail('unavailable');
  if (code === 'NOT_FOUND') fail('not_found');
  fail('bad_response');
}

export async function fetchForeverInput({ slug = PILOT_COMPONENT.slug, key, fetcher = fetch, now = () => new Date() } = {}) {
  if (slug !== PILOT_COMPONENT.slug) fail('not_approved');
  if (!key || !/^fc_mcp_[0-9a-f]{64}$/.test(key)) fail('auth_required');
  let id = 0;
  async function rpc(method, params, { code = false, notification = false } = {}) {
    const message = { jsonrpc: '2.0', ...(notification ? {} : { id: ++id }), method, params };
    const signal = AbortSignal.timeout(8_000);
    let response;
    try {
      response = await fetcher(ENDPOINT, {
        method: 'POST', redirect: 'error', signal,
        headers: { Accept: 'application/json, text/event-stream', 'Content-Type': 'application/json',
          'MCP-Protocol-Version': PROTOCOL, ...(code ? { Authorization: `Bearer ${key}` } : {}) },
        body: JSON.stringify(message),
      });
    } catch (error) { fail(error?.name === 'TimeoutError' ? 'timeout' : 'unavailable'); }
    try {
      if (response.status === 401 || response.status === 403) fail('auth_required');
      if (response.status === 429) fail('quota_exceeded');
      if (response.status >= 500) fail('unavailable');
      if (!response.ok || (notification
        ? response.status !== 202
        : !/^application\/json(?:\s*;|\s*$)/i.test(response.headers.get('Content-Type') || ''))) fail('bad_response');
    } catch (error) {
      void response.body?.cancel().catch(() => {});
      throw error;
    }
    if (notification) return;
    const body = await responseJson(response, signal);
    if (body?.jsonrpc !== '2.0' || body.id !== message.id || !body.result || body.error) fail('bad_response');
    if (body.result.isError) toolError(body.result.structuredContent?.error?.code);
    return body.result;
  }
  const call = async (name, args, options) => {
    const result = await rpc('tools/call', { name, arguments: args }, options);
    const content = result.structuredContent;
    if (!content || typeof content !== 'object' || Array.isArray(content) || result.isError !== false) fail('bad_response');
    return content;
  };
  const init = await rpc('initialize', { protocolVersion: PROTOCOL, capabilities: {},
    clientInfo: { name: 'daily-team-v4', version: '1.0' } });
  if (init.protocolVersion !== PROTOCOL || init.serverInfo?.name !== 'forever-components') fail('bad_response');
  await rpc('notifications/initialized', {}, { notification: true });
  const result = await rpc('tools/list', {});
  for (const name of ['search_components', 'get_component', 'get_license', 'get_component_code']) {
    if (!Array.isArray(result.tools) || !result.tools.some(tool => tool?.name === name)) fail('bad_response');
  }
  const found = await call('search_components', { query: 'inline edit field', category: 'ui-microinteractions', limit: 6 });
  const hit = Array.isArray(found.hits) && found.hits.find(item => item?.slug === slug);
  if (!hit) fail('not_found');
  const selected = { version_id: PILOT_COMPONENT.versionId };
  if (hit.version_id !== selected.version_id) fail('source_mismatch');
  const details = await call('get_component', selected);
  const pin = { ...PILOT_COMPONENT, componentId: details.component_id, pulledAt: now().toISOString() };
  if (!validForeverPin(pin) || details.component_id !== hit.component_id || details.slug !== slug
      || details.version_id !== pin.versionId || details.source_url !== pin.sourceUrl
      || details.content_hash !== pin.sourceHash || details.license?.id !== pin.license
      || !Number.isInteger(details.byte_length) || details.byte_length < 1 || details.byte_length > MAX_SOURCE) fail('source_mismatch');
  const licence = await call('get_license', selected);
  if (licence.slug !== slug || licence.version_id !== pin.versionId || licence.license?.id !== pin.license) fail('source_mismatch');

  // Retrying a transient transport loss only repeats this pinned identity.
  const pull = () => call('get_component_code', { ...selected, format: 'html' }, { code: true });
  let source;
  try { source = await pull(); }
  catch (error) {
    if (!['timeout', 'unavailable'].includes(error.code)) throw error;
    source = await pull();
  }
  if (source.slug !== slug || source.version_id !== pin.versionId || source.component_id !== pin.componentId
      || source.content_hash !== pin.sourceHash || source.license?.id !== pin.license || source.format !== 'html'
      || source.truncated !== false || typeof source.code !== 'string'
      || Buffer.byteLength(source.code) !== source.byte_length) fail('source_mismatch');
  const header = `<!--\n  SPDX-License-Identifier: ${pin.license}\n  Forever Components: ${pin.slug}\n  Source: ${pin.sourceUrl}\n  Licence: https://forevercomponents.com/licence\n-->\n`;
  if (!source.code.startsWith(header)) fail('source_mismatch');
  const html = source.code.slice(header.length);
  if (Buffer.byteLength(html) !== details.byte_length) fail('source_mismatch');
  return checkedForeverInput({ schemaVersion: 1, pin, html });
}

export function foreverCredit(pin) {
  const notice = readFileSync(new URL('./forever-license.txt', import.meta.url), 'utf8').trim();
  return `<!--\nSPDX-License-Identifier: MIT\nForever Components: ${pin.slug}\nSource: ${pin.sourceUrl}\nSource SHA-256: ${pin.sourceHash}\n\n${notice}\n-->\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , slug, file] = process.argv;
  try {
    if (!slug || !file) fail('usage: node forever-mcp.mjs SLUG PRIVATE_OUTPUT');
    const input = await fetchForeverInput({ slug, key: process.env.FOREVER_KEY });
    writeFileSync(file, JSON.stringify(input) + '\n', { mode: 0o600, flag: 'wx' });
    console.log(`Verified ${input.pin.slug} ${input.pin.sourceHash}`);
  } catch (error) {
    if (file && SOURCE_HOLDS.includes(error.code)) {
      try { writeFileSync(file, JSON.stringify({ schemaVersion: 1, hold: error.code }) + '\n', { mode: 0o600, flag: 'wx' }); }
      catch { /* An existing file is never overwritten. */ }
    }
    console.error(error instanceof ForeverInputError ? error.message : 'Forever component input: could_not_write');
    process.exitCode = 1;
  }
}
