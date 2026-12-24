#!/usr/bin/env node
/**
 * Dev-only test harness for the single-file userscript.
 *
 * The userscript is one IIFE, so there is nothing to `require`. Instead this
 * harness extracts named functions/objects from the real shipped source and
 * runs them in a vm context with minimal browser stubs. Tests therefore
 * exercise the exact code that ships, not a copy.
 *
 * Run: node dev/test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const SCRIPT_PATH = path.join(__dirname, '..', 'AutologinMultidevice.user.js');
const CRYPTOJS_PATH = path.join(__dirname, 'vendor', 'crypto-js.min.js');
const source = fs.readFileSync(SCRIPT_PATH, 'utf8');

/**
 * Extract `function <name>(...) { ... }` from the userscript source by
 * matching braces. Good enough for the small, self-contained helpers below.
 */
function extractFunction(src, name) {
    const start = src.indexOf('function ' + name);
    if (start === -1) throw new Error('function not found in userscript: ' + name);
    return extractBraced(src, src.indexOf('{', start), start);
}

/**
 * Extract `const <name> = { ... };` from the userscript source.
 */
function extractConstObject(src, name) {
    const marker = 'const ' + name + ' = {';
    const start = src.indexOf(marker);
    if (start === -1) throw new Error('const object not found in userscript: ' + name);
    return extractBraced(src, src.indexOf('{', start), start);
}

function extractBraced(src, braceStart, sliceStart) {
    let depth = 0;
    for (let i = braceStart; i < src.length; i++) {
        if (src[i] === '{') depth++;
        else if (src[i] === '}') {
            depth--;
            if (depth === 0) return src.slice(sliceStart, i + 1);
        }
    }
    throw new Error('unbalanced braces while extracting from: ' + src.slice(sliceStart, sliceStart + 40));
}

/** Run an extracted function in a sandbox with browser stubs. */
function loadHelper(name, sandbox) {
    const code = extractFunction(source, name);
    const context = vm.createContext(Object.assign({ console, URL }, sandbox));
    vm.runInContext(code, context);
    return vm.runInContext(name, context);
}

/** Load the real CryptoModule with the real pinned CryptoJS. */
function loadCryptoModule() {
    // CryptoJS needs a secure RNG; vm contexts don't inherit Node's globals
    const context = vm.createContext({ console, crypto: require('crypto').webcrypto });
    vm.runInContext(fs.readFileSync(CRYPTOJS_PATH, 'utf8'), context);
    vm.runInContext(extractConstObject(source, 'CryptoModule'), context);
    return {
        CryptoModule: vm.runInContext('CryptoModule', context),
        CryptoJS: vm.runInContext('CryptoJS', context)
    };
}

let passed = 0;
let failed = 0;
const pendingTests = [];

function test(name, fn) {
    const pass = () => {
        passed++;
        console.log('PASS ' + name);
    };
    const fail = (e) => {
        failed++;
        console.log('FAIL ' + name);
        console.log('     ' + String(e.message).split('\n')[0]);
    };
    try {
        const result = fn();
        if (result && typeof result.then === 'function') {
            pendingTests.push(result.then(pass, fail));
            return;
        }
        pass();
    } catch (e) {
        fail(e);
    }
}

// ---------------------------------------------------------------------------
// isHostnameMatchingPattern
// ---------------------------------------------------------------------------
function matches(hostname, pattern, pathname = '/') {
    const fn = loadHelper('isHostnameMatchingPattern', {
        window: { location: { pathname } }
    });
    return fn(hostname, pattern);
}

test('hostname: exact host with wildcard path matches', () => {
    assert.strictEqual(matches('example.com', 'example.com/*'), true);
});

test('hostname: exact host with specific path matches', () => {
    assert.strictEqual(matches('example.com', 'example.com/login', '/login'), true);
});

test('hostname: exact host does not match a different host', () => {
    assert.strictEqual(matches('other.com', 'example.com/*'), false);
});

test('hostname: subdomain wildcard matches a subdomain', () => {
    assert.strictEqual(matches('sub.example.com', '*.example.com/*'), true);
});

test('hostname: subdomain wildcard matches a deep subdomain', () => {
    assert.strictEqual(matches('a.b.example.com', '*.example.com/*'), true);
});

test('hostname: subdomain wildcard does not match the bare domain', () => {
    assert.strictEqual(matches('example.com', '*.example.com/*'), false);
});

test('hostname SECURITY: path must not satisfy the host part of the pattern', () => {
    // "*.example.com/*" must not match evil.com just because the path looks like a host
    assert.strictEqual(matches('evil.com', '*.example.com/*', '/x.example.com/y'), false);
});

test('hostname SECURITY: host prefix must not be accepted without the full host match', () => {
    assert.strictEqual(matches('example.com.evil.org', 'example.com/*'), false);
});

test('hostname: pattern is anchored at the end of the host', () => {
    assert.strictEqual(matches('example.com', 'example.co/*'), false);
});

test('hostname: pattern without a path matches any path', () => {
    assert.strictEqual(matches('10.0.0.1.example.internal', '10.0.0.1.example.internal'), true);
});

test('hostname SECURITY: path pattern is anchored at the end', () => {
    // "example.com/admin" must not match /administrator
    assert.strictEqual(matches('example.com', 'example.com/admin', '/administrator'), false);
    assert.strictEqual(matches('example.com', 'example.com/admin', '/admin'), true);
});

test('hostname: scheme prefix in pattern is ignored', () => {
    assert.strictEqual(matches('demo.sonicwall.com', 'https://demo.sonicwall.com/*', '/login'), true);
});

// ---------------------------------------------------------------------------
// CryptoModule - authenticated encryption envelope (v2)
// ---------------------------------------------------------------------------
const { CryptoModule, CryptoJS } = loadCryptoModule();
const SALT = CryptoModule.generateSalt();
const KEY = CryptoModule.deriveKey('test master password', SALT, 1000);
const OTHER_KEY = CryptoModule.deriveKey('different password', SALT, 1000);
const SECRET_DATA = { username: 'admin', passwords: ['hunter2', 'correct horse'], pairs: [] };

test('crypto: round-trips data', () => {
    const envelope = CryptoModule.encrypt(SECRET_DATA, KEY);
    // JSON compare: objects from the vm realm have a different Object.prototype
    assert.strictEqual(JSON.stringify(CryptoModule.decrypt(envelope, KEY)), JSON.stringify(SECRET_DATA));
});

test('crypto: v2 envelope is authenticated and carries no plaintext', () => {
    const envelope = CryptoModule.encrypt(SECRET_DATA, KEY);
    assert.strictEqual(envelope.v, 2);
    assert.ok(envelope.ct && envelope.iv && envelope.mac);
    assert.strictEqual(JSON.stringify(envelope).includes('hunter2'), false);
});

test('crypto SECURITY: rejects tampered ciphertext', () => {
    const envelope = CryptoModule.encrypt(SECRET_DATA, KEY);
    const raw = Buffer.from(envelope.ct, 'base64');
    raw[0] ^= 0xff;
    envelope.ct = raw.toString('base64');
    assert.throws(() => CryptoModule.decrypt(envelope, KEY));
});

test('crypto SECURITY: rejects tampered MAC', () => {
    const envelope = CryptoModule.encrypt(SECRET_DATA, KEY);
    envelope.mac = envelope.mac.slice(0, -2) + 'AA';
    assert.throws(() => CryptoModule.decrypt(envelope, KEY));
});

test('crypto SECURITY: rejects wrong key', () => {
    const envelope = CryptoModule.encrypt(SECRET_DATA, KEY);
    assert.throws(() => CryptoModule.decrypt(envelope, OTHER_KEY));
});

test('crypto: decrypts legacy v1 payloads for migration', () => {
    const legacyKey = CryptoJS.lib.WordArray.random(32);
    const iv = CryptoJS.lib.WordArray.random(16);
    const ciphertext = CryptoJS.AES.encrypt(JSON.stringify(SECRET_DATA), legacyKey, {
        iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
    }).ciphertext;
    const legacyPayload = {
        encrypted: ciphertext.toString(CryptoJS.enc.Base64),
        iv: iv.toString(CryptoJS.enc.Base64)
    };
    assert.strictEqual(JSON.stringify(CryptoModule.decrypt(legacyPayload, legacyKey)), JSON.stringify(SECRET_DATA));
});

test('crypto: verifier is stable for one key and differs across passwords', () => {
    assert.strictEqual(CryptoModule.createVerifier(KEY), CryptoModule.createVerifier(KEY));
    assert.notStrictEqual(CryptoModule.createVerifier(KEY), CryptoModule.createVerifier(OTHER_KEY));
});

test('crypto: constantTimeEquals compares correctly', () => {
    assert.strictEqual(CryptoModule.constantTimeEquals('abc123', 'abc123'), true);
    assert.strictEqual(CryptoModule.constantTimeEquals('abc123', 'abc124'), false);
    assert.strictEqual(CryptoModule.constantTimeEquals('abc', 'abcd'), false);
});

test('crypto: vendored CryptoJS in the userscript matches dev/vendor copy', () => {
    const lib = fs.readFileSync(CRYPTOJS_PATH, 'utf8').trim();
    assert.ok(source.includes(lib.slice(0, 120)), 'start of vendored lib not found in userscript');
    assert.ok(source.includes(lib.slice(-120)), 'end of vendored lib not found in userscript');
});

// ---------------------------------------------------------------------------
// Alert override - declaration ordering (TDZ)
// ---------------------------------------------------------------------------
test('alert override: networkActive is declared before the override reads it', () => {
    const declaration = source.indexOf('let networkActive');
    const alertOverride = source.indexOf('window.alert = function');
    assert.notStrictEqual(declaration, -1, 'networkActive declaration not found');
    assert.notStrictEqual(alertOverride, -1, 'alert override not found');
    assert.ok(declaration < alertOverride,
        'networkActive must be declared before window.alert is overridden (TDZ hazard)');
});

// ---------------------------------------------------------------------------
// setupSwOSXHRInterception - idempotence guard ordering
// ---------------------------------------------------------------------------
test('swos: a non-SwOS page does not consume the idempotence guard', () => {
    function XHR() { }
    XHR.prototype.open = function () { };
    XHR.prototype.send = function () { };
    const originalOpen = XHR.prototype.open;

    const page = {
        document: { documentElement: { innerHTML: '<html><body>router</body></html>' }, title: '' },
        window: { location: { pathname: '/', href: 'http://10.0.0.1/', origin: 'http://10.0.0.1' } }
    };

    const setup = loadHelper('setupSwOSXHRInterception', {
        document: page.document,
        window: page.window,
        XMLHttpRequest: XHR,
        isCurrentSubnetEnabled: () => true,
        debugLog: () => { },
        GM_getValue: () => new Promise(() => { })
    });

    setup();
    assert.strictEqual(page.window.__autologinSwosPatched, undefined,
        'non-SwOS evaluation must not set the guard');

    // The page now looks like SwOS: a later install in the same document must still work.
    page.document.title = 'MikroTik SwOS';
    page.document.documentElement.innerHTML = '<html><div id="logo">MikroTik SwOS</div></html>';
    setup();
    assert.strictEqual(page.window.__autologinSwosPatched, true,
        'SwOS evaluation must install the interceptor');
    assert.notStrictEqual(XHR.prototype.open, originalOpen,
        'XHR.open must be patched');
    const patchedOpen = XHR.prototype.open;

    setup();
    assert.strictEqual(XHR.prototype.open, patchedOpen, 'second SwOS evaluation must not patch again');
});

// ---------------------------------------------------------------------------
// SecureStorage - envelope metadata
// ---------------------------------------------------------------------------
test('secure storage: envelopes carry no stale salt/iterations metadata', async () => {
    const masterConfig = { enabled: true, v: 2, salt: SALT, iterations: 1000, verifier: 'x' };
    let stored = null;

    const context = vm.createContext({
        console,
        CryptoModule,
        SessionManager: { getSessionKey: async () => null },
        CredentialCache: { get: async () => null, set: async () => { } },
        GM_getValue: async (key, fallback) => (key === 'autologin_master_config' ? masterConfig : fallback),
        GM_setValue: async (key, value) => { stored = value; },
        MASTER_CONFIG_KEY: 'autologin_master_config',
        PBKDF2_LEGACY_ITERATIONS: 1000,
        debugLog: () => { }
    });
    vm.runInContext(extractConstObject(source, 'SecureStorage'), context);
    const SecureStorage = vm.runInContext('SecureStorage', context);

    await SecureStorage.set('test_key', SECRET_DATA, KEY);

    assert.strictEqual(stored._encrypted, true);
    assert.strictEqual('salt' in stored, false, 'envelope must not duplicate the master config salt');
    assert.strictEqual('iterations' in stored, false, 'envelope must not duplicate the master config iterations');
    assert.strictEqual(JSON.stringify(CryptoModule.decrypt(stored, KEY)), JSON.stringify(SECRET_DATA));
});

/** SecureStorage on a fresh install, with the user's answer to the master password prompt. */
function loadFreshStorage(createsMasterPassword) {
    const store = {};
    const context = vm.createContext({
        console,
        CryptoModule,
        SessionManager: { getSessionKey: async () => (store.autologin_master_config ? KEY : null) },
        CredentialCache: { get: async () => null, set: async () => { } },
        GM_getValue: async (key, fallback) => (key in store ? store[key] : fallback),
        GM_setValue: async (key, value) => { store[key] = value; },
        showPasswordPromptWithCoordination: async () => {
            if (createsMasterPassword) store.autologin_master_config = { enabled: true, v: 2, salt: SALT, iterations: 1000 };
            return createsMasterPassword;
        },
        MASTER_CONFIG_KEY: 'autologin_master_config',
        debugLog: () => { }
    });
    vm.runInContext(extractConstObject(source, 'SecureStorage'), context);
    return { SecureStorage: vm.runInContext('SecureStorage', context), store };
}

test('secure storage SECURITY: the first login waits for a master password and is stored encrypted', async () => {
    const { SecureStorage, store } = loadFreshStorage(true);
    await SecureStorage.set('Mikrotik', SECRET_DATA);
    assert.strictEqual(store.Mikrotik._encrypted, true);
    assert.strictEqual(JSON.stringify(store).includes('hunter2'), false, 'plaintext must never reach the store');
    assert.strictEqual(JSON.stringify(CryptoModule.decrypt(store.Mikrotik, KEY)), JSON.stringify(SECRET_DATA));
});

test('secure storage SECURITY: skipping the master password stores nothing', async () => {
    const { SecureStorage, store } = loadFreshStorage(false);
    await assert.rejects(SecureStorage.set('Mikrotik', SECRET_DATA), /Nothing was saved/);
    assert.deepStrictEqual(store, {});
});

test('secure storage SECURITY: the Linksys cloud login never bypasses encryption', () => {
    assert.strictEqual(source.split("'LinksysVelop_smartwifi'").length - 1, 1, 'use SMARTWIFI_KEY, declared once');
    assert.ok(source.includes('const SECRET_KEYS = [...CREDENTIAL_KEYS, SMARTWIFI_KEY]'));
    assert.strictEqual(/GM_[gs]etValue\(SMARTWIFI_KEY/.test(source), false, 'read and write it through SecureStorage');
});

test('master password prompt: Skip only uses names that exist in its scope', () => {
    assert.strictEqual(extractFunction(source, 'showPasswordPrompt').includes('scriptActive'), false,
        'scriptActive lives inside startScript, so assigning it here throws in strict mode');
});

// ---------------------------------------------------------------------------
// Credential sharing - encrypted export/import
// ---------------------------------------------------------------------------
function loadShareModule() {
    const context = vm.createContext({ console, CryptoModule, CryptoJS });
    vm.runInContext(extractConstObject(source, 'ShareFormat'), context);
    // Keep the suite fast: exercise the checks with a low work factor instead
    // of the production 310k PBKDF2 iterations.
    vm.runInContext('ShareFormat.MIN_ITERATIONS = 1000;', context);
    vm.runInContext('const CREDENTIAL_KEYS = ' + JSON.stringify(['LinksysVelop', 'UBNT_INFRA', 'Cisco']) + ';', context);
    vm.runInContext('const PBKDF2_ITERATIONS = 1000;', context);
    for (const name of [
        'normalizeSharePassphrase', 'generateSharePassphrase', 'buildShareFile',
        'parseShareFile', 'decryptShareFile', 'validateSharePayload', 'mergeCredentialSet'
    ]) {
        vm.runInContext(extractFunction(source, name), context);
    }
    return vm.runInContext('({ normalizeSharePassphrase, generateSharePassphrase, buildShareFile, parseShareFile, decryptShareFile, validateSharePayload, mergeCredentialSet })', context);
}

let shareModule = null;
function getShare() {
    if (!shareModule) shareModule = loadShareModule();
    return shareModule;
}

function shareFixture() {
    const Share = getShare();
    return {
        Share,
        passphrase: Share.generateSharePassphrase(),
        devices: {
            UBNT_INFRA: { username: 'ubnt', passwords: ['alpha'], pairs: [{ username: 'ops', password: 'beta' }] },
            LinksysVelop: { username: 'admin', passwords: [], pairs: [], smartwifi: { email: 'a@b.c', password: 'cloud' } }
        }
    };
}

test('share: generated passphrase is 125 bits of unambiguous characters', () => {
    const { Share } = shareFixture();
    const raw = Share.normalizeSharePassphrase(Share.generateSharePassphrase());
    assert.strictEqual(raw.length, 25);
    assert.ok(/^[2-9A-HJ-NP-Z]{25}$/.test(raw), 'unexpected passphrase alphabet: ' + raw);
    assert.notStrictEqual(Share.generateSharePassphrase(), Share.generateSharePassphrase());
});

test('share: round-trips selected devices', () => {
    const { Share, passphrase, devices } = shareFixture();
    const file = Share.buildShareFile(devices, passphrase, '0.21.0');
    const parsed = Share.parseShareFile(JSON.stringify(file));
    // Import normalizes case and separators.
    const payload = Share.decryptShareFile(parsed, passphrase.toLowerCase());
    assert.strictEqual(Object.keys(payload.devices).sort().join(','), 'LinksysVelop,UBNT_INFRA');
    assert.strictEqual(JSON.stringify(payload.devices.UBNT_INFRA), JSON.stringify(devices.UBNT_INFRA));
    assert.strictEqual(JSON.stringify(payload.devices.LinksysVelop.smartwifi), JSON.stringify(devices.LinksysVelop.smartwifi));
});

test('share SECURITY: wrong passphrase fails', () => {
    const { Share, passphrase, devices } = shareFixture();
    const parsed = Share.parseShareFile(JSON.stringify(Share.buildShareFile(devices, passphrase, '0.21.0')));
    assert.throws(() => Share.decryptShareFile(parsed, 'WRONG-PASSPHRASE-12345'), /Wrong passphrase or corrupted file/);
});

test('share SECURITY: tampered payload fails', () => {
    const { Share, passphrase, devices } = shareFixture();
    const file = Share.buildShareFile(devices, passphrase, '0.21.0');
    const raw = Buffer.from(file.payload.ct, 'base64');
    raw[0] ^= 0xff;
    file.payload.ct = raw.toString('base64');
    const parsed = Share.parseShareFile(JSON.stringify(file));
    assert.throws(() => Share.decryptShareFile(parsed, passphrase), /Wrong passphrase or corrupted file/);
});

test('share SECURITY: outer file leaks no device names or secrets', () => {
    const { Share, passphrase, devices } = shareFixture();
    const file = Share.buildShareFile(devices, passphrase, '0.21.0');
    const outer = JSON.stringify({ format: file.format, version: file.version, kdf: file.kdf, payload: file.payload });
    for (const text of ['UBNT_INFRA', 'LinksysVelop', 'alpha', 'beta', 'cloud', 'ubnt', 'a@b.c']) {
        assert.strictEqual(outer.includes(text), false, 'outer file leaked: ' + text);
    }
});

test('share SECURITY: rejects unknown device keys and malformed entries', () => {
    const { Share } = shareFixture();
    const payload = {
        format: 'autologin-export-payload',
        version: 1,
        exportedAt: '',
        scriptVersion: 'x',
        devices: {
            Evil: { username: 'x', passwords: ['p'], pairs: [] },
            Cisco: {
                username: 'admin',
                passwords: ['ok', 42, ''],
                pairs: [{ username: 'u', password: 'p' }, { username: 1, password: 'p' }]
            }
        }
    };
    const clean = Share.validateSharePayload(payload);
    assert.strictEqual(Object.keys(clean.devices).join(','), 'Cisco');
    assert.strictEqual(clean.devices.Cisco.passwords.join(','), 'ok');
    assert.strictEqual(clean.devices.Cisco.pairs.length, 1);
});

test('share SECURITY: rejects absurd KDF work factors', () => {
    const { Share, passphrase, devices } = shareFixture();
    const file = Share.buildShareFile(devices, passphrase, '0.21.0');
    file.kdf.iterations = 1000000000;
    assert.throws(() => Share.parseShareFile(JSON.stringify(file)), /unsupported encryption settings/);
    file.kdf.iterations = 1;
    assert.throws(() => Share.parseShareFile(JSON.stringify(file)), /unsupported encryption settings/);
});

test('share: rejects a file from a newer version', () => {
    const { Share, passphrase, devices } = shareFixture();
    const file = Share.buildShareFile(devices, passphrase, '0.21.0');
    file.version = 2;
    assert.throws(() => Share.parseShareFile(JSON.stringify(file)), /newer AutoLogin version/);
});

test('share: merge dedupes and preserves local credentials', () => {
    const { Share } = shareFixture();
    const existing = { username: 'local', passwords: ['one'], pairs: [{ username: 'a', password: 'b' }] };
    const incoming = { username: 'remote', passwords: ['one', 'two'], pairs: [{ username: 'a', password: 'b' }, { username: 'c', password: 'd' }] };
    const result = Share.mergeCredentialSet(existing, incoming);
    assert.strictEqual(result.data.username, 'local');
    assert.strictEqual(result.data.passwords.join(','), 'one,two');
    assert.strictEqual(result.data.pairs.length, 2);
    assert.strictEqual(result.changed, true);
});

// ---------------------------------------------------------------------------

Promise.all(pendingTests).then(() => {
    console.log('');
    console.log(passed + ' passed, ' + failed + ' failed');
    process.exit(failed === 0 ? 0 : 1);
});
