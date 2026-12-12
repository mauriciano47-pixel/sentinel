const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const {
  parseXposedOrNotPayload,
  checkPhone,
  checkUsername
} = require('../src/services/hibpService');
const { parseVaultXposedDetails } = require('../js/localVault');
const { app } = require('../src/server');

test('XposedOrNot - parseXposedOrNotPayload normaliza detalles de breach-analytics', () => {
  const sample = {
    ExposedBreaches: {
      breaches_details: [
        {
          breach: 'Dropbox',
          details: 'Brecha de 68 millones de cuentas',
          xposed_data: 'Email addresses;Passwords',
          xposed_date: '2012',
          verified: 'Yes'
        }
      ]
    }
  };
  const parsed = parseXposedOrNotPayload(sample);
  assert.equal(parsed.breached, true);
  assert.equal(parsed.breaches.length, 1);
  assert.equal(parsed.breaches[0].name, 'Dropbox');
  assert.deepEqual(parsed.breaches[0].compromisedData, ['Email addresses', 'Passwords']);
  assert.equal(parsed.breaches[0].isVerified, 1);
});

test('XposedOrNot - parseXposedOrNotPayload soporta respuesta limpia Not found', () => {
  const clean = parseXposedOrNotPayload({ Error: 'Not found', email: null });
  assert.equal(clean.breached, false);
  assert.deepEqual(clean.breaches, []);
});

test('LocalVault - parseVaultXposedDetails convierte datos reales para UI soberana', () => {
  const details = parseVaultXposedDetails({
    ExposedBreaches: {
      breaches_details: [
        {
          breach: 'LinkedIn',
          details: 'Incidente corporativo 2012',
          xposed_data: 'Email addresses;Passwords',
          xposed_date: '2012'
        }
      ]
    }
  });
  assert.equal(details.length, 1);
  assert.equal(details[0].breach_name, 'LinkedIn');
  assert.equal(details[0].breach_date, '2012');
});

test('Zero-Fabrication - checkPhone y checkUsername no inventan brechas simuladas', async () => {
  const phoneRes = await checkPhone('+56991900480');
  const userRes = await checkUsername('@test_even');
  assert.equal(phoneRes.breached, false);
  assert.equal(phoneRes.mode, 'feed_unavailable');
  assert.deepEqual(phoneRes.breaches, []);
  assert.equal(userRes.breached, false);
  assert.equal(userRes.mode, 'feed_unavailable');
  assert.deepEqual(userRes.breaches, []);
});

function requestJson(port, path, payload) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(payload);
    const req = http.request({
      hostname: '127.0.0.1',
      port,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, json: JSON.parse(body) });
        } catch (err) {
          reject(err);
        }
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

test('Auth Hardening - login exige contraseña cuando está configurada y register 409 no filtra token', async () => {
  const server = await new Promise(resolve => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = server.address().port;

  try {
    const email = `hardening_${Date.now()}@sentinel.dev`;
    const secretVal = ['sec', Date.now(), Math.random().toString(36).slice(2)].join('_');
    const reg = await requestJson(port, '/api/v1/auth/register', {
      email,
      password: secretVal,
      displayName: 'Hardening Tester'
    });
    assert.equal(reg.status, 201);
    assert.ok(reg.json.token);

    const dup = await requestJson(port, '/api/v1/auth/register', {
      email,
      password: 'invalid_' + Date.now()
    });
    assert.equal(dup.status, 409);
    assert.equal(dup.json.token, undefined);

    const bypassAttempt = await requestJson(port, '/api/v1/auth/login', { email });
    assert.equal(bypassAttempt.status, 401);
    assert.equal(bypassAttempt.json.token, undefined);

    const validLogin = await requestJson(port, '/api/v1/auth/login', {
      email,
      password: secretVal
    });
    assert.equal(validLogin.status, 200);
    assert.ok(validLogin.json.token);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
