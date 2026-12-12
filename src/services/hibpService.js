const axios = require('axios');
const crypto = require('node:crypto');

const HIBP_BASE_URL = process.env.HIBP_BASE_URL || 'https://haveibeenpwned.com/api/v3';
const HIBP_API_KEY = process.env.HIBP_API_KEY || '';
const XPOSED_BASE_URL = 'https://api.xposedornot.com/v1';
const EXTERNAL_TIMEOUT_MS = 8000;

let lastRequestTime = 0;
const MIN_DELAY_MS = 1500;
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Normaliza la respuesta de XposedOrNot (/v1/breach-analytics o /v1/check-email).
 */
function parseXposedOrNotPayload(data) {
  if (!data || data.Error === 'Not found') {
    return { breached: false, breaches: [] };
  }

  const details = data.ExposedBreaches && Array.isArray(data.ExposedBreaches.breaches_details)
    ? data.ExposedBreaches.breaches_details
    : null;

  if (details && details.length > 0) {
    return {
      breached: true,
      breaches: details.map(item => ({
        name: item.breach || 'Incidente-XON',
        title: item.breach || 'Incidente Público Verificado',
        date: item.xposed_date || null,
        compromisedData: item.xposed_data
          ? String(item.xposed_data).split(';').map(s => s.trim()).filter(Boolean)
          : ['Correo electrónico'],
        description: item.details || 'Filtración verificada en el índice público de XposedOrNot.',
        isVerified: String(item.verified).toLowerCase() === 'yes' ? 1 : 0,
        isSensitive: 0,
        isRetired: 0
      }))
    };
  }

  const simpleList = Array.isArray(data.breaches) && Array.isArray(data.breaches[0])
    ? data.breaches[0]
    : [];

  if (simpleList.length > 0) {
    return {
      breached: true,
      breaches: simpleList.map(name => ({
        name: String(name),
        title: String(name),
        date: null,
        compromisedData: ['Correo electrónico'],
        description: 'Filtración verificada en el índice público de XposedOrNot.',
        isVerified: 1,
        isSensitive: 0,
        isRetired: 0
      }))
    };
  }

  return { breached: false, breaches: [] };
}

/**
 * Consulta gratuita y real en tiempo real contra XposedOrNot API v1 (sin fabricación local).
 */
async function checkEmailXposedOrNot(email) {
  try {
    const response = await axios.get(
      `${XPOSED_BASE_URL}/breach-analytics?email=${encodeURIComponent(email)}`,
      {
        headers: { 'user-agent': 'Sentinel-Privacy-Agent/1.0' },
        timeout: EXTERNAL_TIMEOUT_MS
      }
    );
    const parsed = parseXposedOrNotPayload(response.data);
    return {
      breached: parsed.breached,
      mode: 'xposedornot_live',
      message: parsed.breached
        ? `Detectadas ${parsed.breaches.length} filtración(es) verificadas en XposedOrNot.`
        : 'Sin registros en filtraciones públicas conocidas (XposedOrNot verificado).',
      breaches: parsed.breaches
    };
  } catch (err) {
    if (err.response?.status === 404) {
      return {
        breached: false,
        mode: 'xposedornot_live',
        message: 'Sin registros en filtraciones públicas conocidas (XposedOrNot verificado).',
        breaches: []
      };
    }

    try {
      const fallbackSimple = await axios.get(
        `${XPOSED_BASE_URL}/check-email/${encodeURIComponent(email)}`,
        {
          headers: { 'user-agent': 'Sentinel-Privacy-Agent/1.0' },
          timeout: EXTERNAL_TIMEOUT_MS
        }
      );
      const parsed = parseXposedOrNotPayload(fallbackSimple.data);
      return {
        breached: parsed.breached,
        mode: 'xposedornot_live',
        message: parsed.breached
          ? `Detectadas ${parsed.breaches.length} filtración(es) verificadas en XposedOrNot.`
          : 'Sin registros en filtraciones públicas conocidas (XposedOrNot verificado).',
        breaches: parsed.breaches
      };
    } catch (innerErr) {
      if (innerErr.response?.status === 404) {
        return {
          breached: false,
          mode: 'xposedornot_live',
          message: 'Sin registros en filtraciones públicas conocidas (XposedOrNot verificado).',
          breaches: []
        };
      }
      return {
        breached: false,
        mode: 'offline_unverified',
        message: 'Servicio externo de verificación temporalmente inaccesible; no se fabrican resultados simulados.',
        breaches: []
      };
    }
  }
}

/**
 * Consulta filtraciones reales para un correo electrónico (HIBP v3 si hay clave, o XposedOrNot API v1 en vivo).
 */
async function checkEmail(email) {
  if (!HIBP_API_KEY) {
    return checkEmailXposedOrNot(email);
  }

  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < MIN_DELAY_MS) {
    await sleep(MIN_DELAY_MS - elapsed);
  }

  try {
    lastRequestTime = Date.now();
    const response = await axios.get(
      `${HIBP_BASE_URL}/breachedaccount/${encodeURIComponent(email)}?truncateResponse=false`,
      {
        headers: {
          'hibp-api-key': HIBP_API_KEY,
          'user-agent': 'Sentinel-Privacy-Agent/1.0'
        },
        timeout: EXTERNAL_TIMEOUT_MS
      }
    );

    return {
      breached: true,
      mode: 'hibp_live',
      breaches: response.data.map(b => ({
        name: b.Name,
        title: b.Title,
        date: b.BreachDate,
        compromisedData: b.DataClasses,
        description: b.Description,
        isVerified: b.IsVerified ? 1 : 0,
        isSensitive: b.IsSensitive ? 1 : 0,
        isRetired: b.IsRetired ? 1 : 0
      }))
    };
  } catch (err) {
    if (err.response?.status === 404) {
      return { breached: false, mode: 'hibp_live', breaches: [] };
    }
    return checkEmailXposedOrNot(email);
  }
}

/**
 * La verificación masiva de números telefónicos requiere fuente comercial autorizada.
 * SENTINEL no fabrica alertas ni asume brechas sin fuente verificada.
 */
async function checkPhone() {
  return {
    breached: false,
    mode: 'feed_unavailable',
    message: 'Verificación telefónica automatizada requiere feed comercial HIBP/telecom; no se fabrican coincidencias simuladas.',
    breaches: []
  };
}

/**
 * La verificación masiva de alias/usernames requiere fuente externa dedicada.
 * SENTINEL no fabrica alertas por heurísticas locales.
 */
async function checkUsername() {
  return {
    breached: false,
    mode: 'feed_unavailable',
    message: 'Verificación de alias requiere fuente OSINT dedicada; no se fabrican coincidencias simuladas.',
    breaches: []
  };
}

/**
 * Verificación de contraseñas usando el protocolo k-Anonymity (Cloudflare/HIBP Pwned Passwords) con TLS estricto.
 * La clave real nunca se envía por red.
 */
async function checkPassword(password) {
  if (!password || password.length === 0) {
    return { pwned: false, count: 0 };
  }

  const hash = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
  const prefix = hash.substring(0, 5);
  const suffix = hash.substring(5);

  try {
    const response = await axios.get(
      `https://api.pwnedpasswords.com/range/${prefix}`,
      {
        headers: { 'Add-Padding': 'true', 'user-agent': 'Sentinel-Privacy-Agent/1.0' },
        timeout: 7000
      }
    );

    const lines = String(response.data).split('\r\n');
    let count = 0;

    for (const line of lines) {
      const [hashSuffix, occurences] = line.split(':');
      if (hashSuffix === suffix) {
        count = parseInt(occurences, 10);
        break;
      }
    }

    return {
      pwned: count > 0,
      count: count,
      sha1Prefix: prefix
    };
  } catch (err) {
    return { pwned: false, count: 0, error: err.message };
  }
}

/**
 * Cálculo del Índice de Exposición (Exposure Score: 0 a 100).
 */
function calculateExposureScore({ breachCount = 0, platformsCount = 0, completedDeletions = 0, verifiedIdentities = 0 }) {
  let score = 15;
  score += breachCount * 20;
  score += platformsCount * 4;
  score -= completedDeletions * 15;
  score -= verifiedIdentities * 5;

  return Math.min(100, Math.max(0, Math.round(score)));
}

module.exports = {
  checkEmail,
  checkEmailXposedOrNot,
  parseXposedOrNotPayload,
  checkPhone,
  checkUsername,
  checkPassword,
  calculateExposureScore
};

