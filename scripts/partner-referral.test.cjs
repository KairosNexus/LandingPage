const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const { webcrypto } = require('node:crypto');

function browser({ path = '/nextgenvp', cookie = '', failVisits = false, blocked = false } = {}) {
  const calls = [];
  let cookies = cookie;
  const document = {};
  Object.defineProperty(document, 'cookie', {
    get() { if (blocked) throw Error('blocked'); return cookies; },
    set(value) { if (blocked) throw Error('blocked'); cookies = value; },
  });
  const window = { location: { pathname: path, search: '', hostname: 'www.kairosng.com', protocol: 'https:' }, setTimeout, clearTimeout };
  const modules = new Map();
  let firstSource, latestSource;
  const fetch = async (url, options) => {
    const body = JSON.parse(options.body);
    calls.push({ url, body });
    if (failVisits) throw Error('offline');
    firstSource ||= body.referralPartner || 'nextgenvp';
    latestSource = body.referralPartner || latestSource || firstSource;
    return { ok: true, json: async () => ({ data: { token: body.referralToken, expiresAt: new Date(Date.now() + 90 * 86400000).toISOString(), firstSource, latestSource } }) };
  };
  function load(name) {
    if (modules.has(name)) return modules.get(name);
    const exports = {};
    modules.set(name, exports);
    const code = ts.transpileModule(fs.readFileSync(`src/lib/${name}.ts`, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
    vm.runInNewContext(code, { exports, window, document, crypto: webcrypto, AbortController, URL, URLSearchParams, FormData, fetch, process: { env: {} }, require(dep) {
      if (dep.startsWith('./')) return load(dep.slice(2));
      if (dep === 'axios') return { create: () => ({ post: async (url, body) => { calls.push({ url, body }); return { data: { message: 'ok' } }; } }) };
      return require(dep);
    } });
    return exports;
  }
  return { load, calls, window, cookie: () => cookies };
}

test('ordinary visitors are not recorded or given referral cookies', async () => {
  const b = browser({ path: '/' });
  await b.load('partner-referral').trackPartnerVisit();
  assert.equal(b.calls.length, 0);
  assert.equal(b.cookie(), '');
});

test('deduplicates remounts, persists 90-day cookie, and shares it with app subdomain', async () => {
  const b = browser();
  const tracker = b.load('partner-referral');
  await Promise.all([tracker.trackPartnerVisit(), tracker.trackPartnerVisit()]);
  assert.equal(b.calls.length, 1);
  assert.match(b.calls[0].body.referralToken, /^[a-f0-9]{64}$/);
  assert.match(b.cookie(), /Domain=kairosng.com/);
  assert.match(b.cookie(), /SameSite=Lax; Domain=kairosng.com; Secure/);
  const saved = JSON.parse(decodeURIComponent(b.cookie().split(';')[0].split('=')[1]));
  assert.ok(Math.abs(Date.parse(saved.expiresAt) - Date.now() - 90 * 86400000) < 1000);
});

test('attribution survives navigation and a fresh page/module instance', async () => {
  const first = browser();
  await first.load('partner-referral').trackPartnerVisit();
  const next = browser({ path: '/contact', cookie: first.cookie() });
  const referral = await next.load('partner-referral').getReferralSubmission();
  assert.equal(referral.referralPartner, 'nextgenvp');
  assert.equal(referral.referralToken, first.calls[0].body.referralToken);
  assert.equal(next.calls[0].body.referralPartner, undefined);
});

test('drops expired attribution on a direct return', async () => {
  const cookie = 'kairos_partner_referral_v2=' + encodeURIComponent(JSON.stringify({ token: 'a'.repeat(64), expiresAt: new Date(0).toISOString(), firstSource: 'nextgenvp', latestSource: 'nextgenvp' }));
  const b = browser({ path: '/contact', cookie });
  const data = await b.load('partner-referral').getReferralSubmission();
  assert.equal(data.referralToken, undefined);
  assert.equal(data.referralPartner, undefined);
  assert.equal(b.calls.length, 0);
});

test('storage restrictions and unavailable visit recording do not block SOW attribution', async () => {
  const b = browser({ blocked: true, failVisits: true });
  const referral = await b.load('partner-referral').getReferralSubmission();
  assert.equal(referral.referralPartner, 'nextgenvp');
  assert.match(referral.referralToken, /^[a-f0-9]{64}$/);
});

test('sends structured attribution with SOW, enquiry, and call without rewriting user text', async () => {
  const b = browser();
  const api = b.load('api');
  await api.submitBusinessRequest({ fullName: 'Founder', workEmail: 'founder@example.com', subject: 'Build team', message: 'Our original SOW description.', attachments: [] });
  const sow = b.calls.find(call => call.url === '/business-inquiries/requests').body;
  assert.equal(sow.get('message'), 'Our original SOW description.');
  assert.equal(sow.get('referralPartner'), 'nextgenvp');
  assert.match(sow.get('referralToken'), /^[a-f0-9]{64}$/);
  await api.submitBusinessEnquiry({ fullName: 'Founder', workEmail: 'founder@example.com', subject: 'Hiring enquiry', message: 'Our original enquiry description.' });
  assert.equal(b.calls.find(call => call.url.endsWith('/enquiries')).body.referralToken, sow.get('referralToken'));
  await api.scheduleCustomerSuccessCall({ fullName: 'Founder', workEmail: 'founder@example.com', projectSummary: 'Our original project summary.', scheduledFor: '2027-01-01T12:00:00Z', timezone: 'UTC' });
  const call = b.calls.find(call => call.url.endsWith('/call-bookings')).body;
  assert.equal(call.projectSummary, 'Our original project summary.');
  assert.equal(call.referralToken, sow.get('referralToken'));
});

test('records campaign fields without storing URL queries or contact details', async () => {
  const b = browser();
  b.window.location.search = '?utm_source=nextgenvp&utm_campaign=founder_launch&utm_medium=partner&utm_content=newsletter&email=private@example.com';
  await b.load('partner-referral').trackPartnerVisit();
  const payload = b.calls[0].body;
  assert.equal(payload.campaign, 'founder_launch');
  assert.equal(payload.path, '/nextgenvp');
  assert.equal(JSON.stringify(payload).includes('private@example.com'), false);
});

test('prefills private WhatsApp and email references without counting a conversion', async () => {
  const b = browser();
  b.window.location.href = 'https://www.kairosng.com/nextgenvp';
  const tracker = b.load('partner-referral');
  await tracker.trackPartnerVisit();
  const count = b.calls.length;
  const whatsapp = { href: 'https://wa.me/2347085580359' };
  tracker.decoratePartnerContactLink(whatsapp);
  assert.match(new URL(whatsapp.href).searchParams.get('text'), /NextGen Venture Partners/);
  const mail = { href: 'mailto:info@kairosnexusglobal.com' };
  tracker.decoratePartnerContactLink(mail);
  assert.match(new URL(mail.href).searchParams.get('body'), /nextgenvp/);
  assert.equal(b.calls.length, count);
});

for (const partner of ['nextgenvp', 'loyola']) test(`attributes ${partner} SOW and return navigation to its configured partner`, async () => {
  const b = browser({ path: `/${partner}` });
  const api = b.load('api');
  await api.submitBusinessRequest({ fullName: 'Partner Founder', workEmail: 'founder@example.com', subject: 'Build team', message: 'Partner SOW description.', attachments: [] });
  const sow = b.calls.find(call => call.url === '/business-inquiries/requests').body;
  assert.equal(sow.get('referralPartner'), partner);
  assert.equal(b.calls[0].body.path, `/${partner}`);
  b.window.location.pathname = '/contact';
  assert.equal((await b.load('partner-referral').getReferralSubmission()).referralPartner, partner);
});
