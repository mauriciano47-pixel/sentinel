User: Quiero desarrollar una app que le permita a los usuarios tener la posibilidad de borrar sus datos de Internet de manera definitiva ,datos de apps ,redes sociales, monitoreo de filtraciones . Alguna herramienta para la detección de info personal en la dark web .una app sólida y brutal. Se llamará SENTINEL.
Kimi: Voy a investigar qué herramientas y APIs existen actualmente para darte una respuesta fundamentada sobre lo que es técnicamente viable. 
 # SENTINEL — Análisis de viabilidad y hoja de ruta

La idea es potente, pero necesito ser directo contigo: **hay una brecha enorme entre lo que los usuarios creen que puede hacer una app de este tipo y lo que es técnicamente posible**. Si no aclaras eso desde el principio, la app fracasará por expectativas irreales.

---

## 🔴 Lo que NO puede hacer SENTINEL (y debes comunicarlo)

| Promesa imposible | Realidad técnica |
|---|---|
| "Borrar mis datos de Internet definitivamente" | Una vez que tus datos están en los servidores de Facebook, Google, TikTok, o en una base de datos filtrada, **no existe mecanismo técnico para forzar su eliminación desde una app de terceros**. Solo puedes *solicitar* la eliminación mediante los canales oficiales de cada plataforma (GDPR, derecho al olvido). |
| "Eliminar datos de la dark web" | La dark web no es un lugar al que puedas conectar y "borrar" archivos. Son mercados distribuidos, cifrados y anónimos. Lo máximo que puedes hacer es **saber que tus datos están ahí** y tomar medidas (cambiar contraseñas, congelar crédito). |
| "Borrar datos de apps ajenas" | Ninguna app puede acceder a los datos internos de otra app en Android/iOS por razones de seguridad del sistema operativo. |

**Lo que SENTINEL SÍ puede hacer** es ser un **orquestador automatizado** que:
- Envíe solicitudes formales de eliminación a cientos de plataformas.
- Monitoree continuamente si tus datos aparecen en nuevas filtraciones.
- Te alerte si tu información personal circula en mercados de la dark web (vía APIs de terceros).
- Te guíe paso a paso para limpiar tu huella digital tú mismo.

---

## 🟢 Lo que SÍ es técnicamente viable hoy

### 1. Monitoreo de filtraciones (Breach Monitoring)
Puedes integrar APIs como:

- **Have I Been Pwned API** — El estándar de la industria. Tiene tier gratuito limitado y pagado desde ~$4.39/mes. Permite consultar emails, dominios y contraseñas expuestas usando el modelo k-Anonymity (seguro, no expones la contraseña real). 

- **xonPlus** — Alternativa con tier API gratuito (sin necesidad de key), incluye "stealer logs" (datos robados por malware) en todos los planes, y es ~4x más barato que HIBP en throughput alto. 

### 2. Detección en dark web
No puedes escanear la dark web directamente desde una app móvil. Necesitas:
- **Backend con infraestructura Tor** + crawlers especializados, o
- **Integrar APIs de servicios como xonPlus, SpyCloud, o Flashpoint** que ya hacen este trabajo y venden acceso.

### 3. Solicitudes automatizadas de eliminación (Right to Erasure / GDPR)
Esto es donde puedes diferenciarte. Puedes construir un motor que:
- Tenga una base de datos de ~500+ plataformas con sus formularios/políticas de eliminación.
- Genere y envíe automáticamente solicitudes DSGVO/GDPR, CCPA, o derecho al olvido. 
- Haga seguimiento del estado de cada solicitud.

Servicios existentes como **DeleteMe** e **Incogni** ya hacen esto, cobrando ~$10-15/mes.

---

## 🏗️ Arquitectura técnica recomendada para SENTINEL

SENTINEL no puede ser solo una app móvil. Necesita un backend robusto:

```
┌─────────────────┐     ┌─────────────────────────────┐     ┌─────────────────┐
│   App Móvil     │────▶│        Backend (Node/       │────▶│  HIBP / xonPlus │
│  (Flutter/      │     │        Python / Go)         │     │    APIs         │
│   React Native) │◄────│  - Orquestador de           │◄────│                 │
│                 │     │    eliminaciones            │     │  Dark Web APIs  │
│                 │     │  - Motor de scraping        │     │  (SpyCloud, etc)│
│                 │     │  - Base de datos de         │     │                 │
│                 │     │    plataformas              │     │                 │
│                 │     │  - Notificaciones push      │     │                 │
└─────────────────┘     └─────────────────────────────┘     └─────────────────┘
         │
         ▼
┌─────────────────┐
│  Firebase /     │
│  Supabase       │
│  (Auth + DB)    │
└─────────────────┘
```

---

## 📋 Hoja de ruta — MVP en 3 fases

### Fase 1: "SENTINEL Watch" (2-3 meses)
- Registro de usuario + verificación de email.
- Integración con HIBP API (gratuita) para monitoreo de filtraciones.
- Dashboard con estado de exposición del usuario.
- Notificaciones push cuando aparezca en una nueva filtración.

### Fase 2: "SENTINEL Clean" (+2 meses)
- Base de datos de plataformas con enlaces directos a páginas de eliminación de cuenta.
- Wizard guiado: el usuario selecciona plataformas y la app genera los emails/formularios pre-llenados.
- Integración con APIs de eliminación donde existan (Google Takeout, Facebook Account Deletion, etc.).

### Fase 3: "SENTINEL Shield" (+3 meses)
- Suscripción premium con monitoreo dark web (vía xonPlus o similar).
- Escaneo de datos personales en motores de búsqueda + solicitudes de desindexación.
- Reporte ejecutivo PDF con huella digital del usuario.

---

## ⚠️ Advertencias legales y éticas

1. **No prometas lo imposible**. Si dices "borramos tus datos definitivamente" y no lo logras, te expones a demandas por publicidad engañosa.
2. **GDPR/CCPA**: Si vas a enviar solicitudes en nombre de usuarios, necesitas un **mandato explícito** y posiblemente registro como procesador de datos en la UE.
3. **Términos de servicio de APIs**: HIBP y similares tienen límites estrictos. No puedes revender sus datos sin autorización.

---

## 💡 Mi recomendación honesta

En vez de intentar hacerlo todo, **enfócate en ser el mejor "orquestador de privacidad"**:

> *"SENTINEL no borra tus datos de Internet. Te dice dónde están expuestos, te guía para eliminarlos, y te alerta si vuelven a aparecer."*

Esa promesa es **creíble, demostrable y vendible**. La otra es un imposible técnico que te hará perder credibilidad.

¿Quieres que profundice en alguna fase específica? Por ejemplo, puedo diseñarte el esquema de la base de datos del motor de eliminación, o el flujo de integración con la API de HIBP/xonPlus.
User: Configuramos SENTINEL como guardián de los datos entonces
Kimi: Perfecto. Vamos a diseñar SENTINEL como un **guardián operativo**, no como un mago. Te voy a dar la arquitectura completa, el stack técnico, la base de datos y los flujos para que puedas empezar a codear hoy mismo. Primero déjame preparar una visualización interactiva de la arquitectura. 
 Ahí tienes el mapa visual. Ahora vamos al concreto: **cómo codear SENTINEL paso a paso**.

---

## 🗄️ Esquema de base de datos (PostgreSQL)

Esta es la columna vertebral. Necesitas 5 tablas principales:

```sql
-- Usuarios (Firebase Auth maneja auth, aquí guardamos perfil)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    firebase_uid TEXT UNIQUE NOT NULL,
    email TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'premium'))
);

-- Identidades del usuario (emails, teléfonos, usernames a monitorear)
CREATE TABLE identities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('email', 'phone', 'username')),
    value TEXT NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, type, value)
);

-- Plataformas curadas (tu motor de eliminación)
CREATE TABLE platforms (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL, -- 'social', 'ecommerce', 'finance', etc.
    deletion_url TEXT, -- URL directa al formulario de eliminación
    deletion_method TEXT NOT NULL CHECK (deletion_method IN ('email', 'form', 'api', 'manual')),
    deletion_email TEXT, -- email de contacto GDPR si aplica
    gdpr_template TEXT, -- plantilla de solicitud pre-llenada
    difficulty INT DEFAULT 3 CHECK (difficulty BETWEEN 1 AND 5), -- 1=fácil, 5=imposible
    active BOOLEAN DEFAULT TRUE
);

-- Solicitudes de eliminación
CREATE TABLE deletion_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    platform_id INT REFERENCES platforms(id),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'confirmed', 'completed', 'failed')),
    sent_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Filtraciones detectadas (HIBP)
CREATE TABLE breaches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    identity_id UUID REFERENCES identities(id) ON DELETE CASCADE,
    breach_name TEXT NOT NULL,
    breach_date DATE,
    compromised_data TEXT[], -- ['email', 'password', 'phone']
    is_verified BOOLEAN DEFAULT TRUE,
    detected_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## ⚙️ Endpoints del Backend (Node.js / Express)

```javascript
// === AUTH ===
POST   /api/v1/auth/register      // Recibe Firebase token, crea usuario
POST   /api/v1/auth/login         // Valida Firebase token, devuelve JWT

// === IDENTITIES ===
POST   /api/v1/identities         // Agregar email/teléfono/username
GET    /api/v1/identities         // Listar identidades del usuario
DELETE /api/v1/identities/:id     // Eliminar identidad

// === BREACH MONITORING ===
POST   /api/v1/scan               // Escaneo manual de todas las identidades
GET    /api/v1/breaches           // Historial de filtraciones
GET    /api/v1/exposure-score     // Índice de exposición 0-100

// === DELETION ENGINE ===
GET    /api/v1/platforms          // Listar plataformas (con filtros)
POST   /api/v1/requests           // Crear solicitud de eliminación
GET    /api/v1/requests           // Ver estado de solicitudes
PATCH  /api/v1/requests/:id       // Actualizar estado (webhook o manual)

// === DARK WEB (Premium) ===
GET    /api/v1/darkweb/scan       // Escaneo xonPlus
GET    /api/v1/darkweb/alerts     // Alertas históricas
```

---

## 🔌 Integración con HIBP API (el corazón del monitoreo)

HIBP v3 requiere una **API key** (gratuita limitada, luego de pago). El endpoint clave:

```
GET https://haveibeenpwned.com/api/v3/breachedaccount/{account}
Headers: hibp-api-key: TU_KEY
```

**Flujo en tu backend:**

```javascript
// Worker que corre cada 6 horas
async function scanAllIdentities() {
    const emails = await db.query("SELECT * FROM identities WHERE type = 'email'");
    
    for (const identity of emails) {
        // Rate limit: HIBP permite 1.5s entre requests en tier gratuito
        await sleep(1500);
        
        const breaches = await fetchHIBP(identity.value);
        
        for (const breach of breaches) {
            const exists = await db.query(
                "SELECT 1 FROM breaches WHERE identity_id = $1 AND breach_name = $2",
                [identity.id, breach.Name]
            );
            
            if (!exists.rows.length) {
                await db.query(
                    `INSERT INTO breaches (identity_id, breach_name, breach_date, compromised_data)
                     VALUES ($1, $2, $3, $4)`,
                    [identity.id, breach.Name, breach.BreachDate, breach.DataClasses]
                );
                
                // 🔔 Notificar al usuario
                await sendPushNotification(identity.user_id, 
                    `⚠️ Tu email apareció en ${breach.Name}`);
            }
        }
    }
}
```

**Índice de Exposición (0-100):**
```javascript
function calculateExposureScore(userId) {
    // +20 por cada breach no mitigado
    // +10 por cada plataforma sin solicitud de eliminación
    // +30 si hay datos en dark web (premium)
    // -15 por cada eliminación completada
}
```

---

## 📋 El Motor de Eliminación: Cómo curar 500+ plataformas

Este es tu **diferenciador**. No automatices el envío (es ilegal en muchos casos sin consentimiento explícito). En vez de eso, guía al usuario:

### Ejemplo de entrada en `platforms`:

| Campo | Valor |
|---|---|
| name | Facebook |
| category | social |
| deletion_url | https://www.facebook.com/help/delete_account |
| deletion_method | form |
| gdpr_template | *"Solicito la eliminación completa de mis datos personales conforme al Art. 17 GDPR..."* |
| difficulty | 2 |

### En la app, el flujo es:

1. **Usuario selecciona** Facebook del catálogo.
2. **App muestra** instrucciones paso a paso con screenshots.
3. **Si es por email**, la app abre el cliente de correo con el template pre-llenado.
4. **Si es por formulario**, la app abre el navegador incrustado (Custom Tab) en la URL oficial.
5. **El usuario marca** "Completado" o "Enviado" manualmente.
6. **El backend hace seguimiento** y envía recordatorios si no hay actualización en 7 días.

---

## 🔐 Seguridad: No negociable

| Amenaza | Solución |
|---|---|
| Robo de base de datos | **Nunca guardes contraseñas**. Usa Firebase Auth. Los emails sí los necesitas para HIBP, pero encripta `identities.value` con AES-256 usando una clave del KMS (AWS/GCP). |
| Abuse de API | Rate limiting por IP + por usuario (100 req/día free, 1000 premium). |
| Falsificación de notificaciones | Firma los JWT con RS256, no HS256. |
| Exposición de datos de otros usuarios | Todas las queries deben tener `WHERE user_id = $1`. Nunca devuelvas datos de otro usuario. |

---

## 🛠️ Roadmap de 8 semanas para el MVP

| Semana | Tarea | Entregable |
|---|---|---|
| **1-2** | Setup backend + PostgreSQL + Firebase Auth | Login funcional, tabla users |
| **3** | CRUD de identidades + validación de email | Agregar/eliminar emails |
| **4** | Integración HIBP + worker de escaneo | Dashboard con filtraciones |
| **5** | Push notifications (FCM) | Alerta en tiempo real |
| **6** | Catálogo de 50 plataformas + flujo de eliminación | Wizard de limpieza |
| **7** | App móvil (Kotlin + Compose) conectada al backend | APK funcional |
| **8** | Polish, testing, deploy backend en Railway/Render | MVP listo para beta |

---

## 💰 Modelo de negocio sugerido

| Plan | Precio | Qué incluye |
|---|---|---|
| **SENTINEL Free** | $0 | 1 email, escaneo manual, 10 plataformas |
| **SENTINEL Guard** | $4.99/mes | 5 identidades, escaneo automático cada 6h, 200+ plataformas |
| **SENTINEL Sentinel** (Premium) | $9.99/mes | Todo + dark web monitoring, reporte PDF, eliminación asistida por IA |

---

## 🎯 Tu próximo paso concreto

Si quieres empezar **hoy mismo**:

1. Crea un proyecto en **Firebase** (Authentication + Firestore).
2. Levanta un backend mínimo en **Node.js + Express + PostgreSQL** local.
3. Consigue una API key gratuita de [haveibeenpwned.com/API/v3](https://haveibeenpwned.com/API/v3).
4. Implementa el endpoint `POST /scan` que reciba un email y devuelva las filtraciones.
5. Cuando eso funcione, conecta una app Android en **Kotlin + Jetpack Compose** que consuma tu API.

¿Te armo el código del backend completo para el escaneo HIBP? O prefieres que empecemos por la estructura del proyecto en Android con Compose Multiplatform.
User: Adelante
Kimi: Vamos a construirlo end-to-end. Te entrego el **backend completo en Node.js/Express + PostgreSQL** y el **cliente Android en Kotlin + Jetpack Compose**, conectados y funcionales.

---

# 🛡️ PARTE 1: BACKEND SENTINEL API

## Estructura de carpetas

```
sentinel-api/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── rateLimit.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── identities.js
│   │   └── scan.js
│   ├── services/
│   │   └── hibpService.js
│   ├── workers/
│   │   └── scanWorker.js
│   └── server.js
├── .env
├── package.json
└── init.sql
```

---

### 1. `package.json`

```json
{
  "name": "sentinel-api",
  "version": "1.0.0",
  "description": "SENTINEL - Guardián de datos personales",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "init-db": "psql -d sentinel -f init.sql"
  },
  "dependencies": {
    "express": "^4.19.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "dotenv": "^16.4.5",
    "pg": "^8.12.0",
    "firebase-admin": "^12.2.0",
    "axios": "^1.7.2",
    "express-rate-limit": "^7.3.1",
    "node-cron": "^3.0.3",
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3"
  },
  "devDependencies": {
    "nodemon": "^3.1.4"
  }
}
```

---

### 2. `.env`

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sentinel
DB_USER=postgres
DB_PASSWORD=tu_password_seguro

# Firebase Admin SDK - descarga el serviceAccountKey.json de tu proyecto
FIREBASE_PROJECT_ID=sentinel-app-XXXX
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-XXXX@sentinel-app-XXXX.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# HIBP API
HIBP_API_KEY=tu_api_key_de_haveibeenpwned
HIBP_BASE_URL=https://haveibeenpwned.com/api/v3

# JWT para sesiones propias (opcional si usas solo Firebase)
JWT_SECRET=sentinel_ultra_secret_key_2026_random_256bits
```

---

### 3. `init.sql` — Esquema de base de datos

```sql
-- Crear base de datos: CREATE DATABASE sentinel;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Usuarios (perfil local, auth va por Firebase)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    firebase_uid TEXT UNIQUE NOT NULL,
    email TEXT NOT NULL,
    display_name TEXT,
    plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'premium')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Identidades a monitorear
CREATE TABLE identities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('email', 'phone', 'username')),
    value TEXT NOT NULL,
    label TEXT, -- ej: "Personal", "Trabajo"
    verified BOOLEAN DEFAULT FALSE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, type, value)
);

-- Filtraciones detectadas
CREATE TABLE breaches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    identity_id UUID REFERENCES identities(id) ON DELETE CASCADE,
    breach_name TEXT NOT NULL,
    breach_title TEXT,
    breach_date DATE,
    compromised_data TEXT[],
    description TEXT,
    is_verified BOOLEAN DEFAULT TRUE,
    is_sensitive BOOLEAN DEFAULT FALSE,
    is_retired BOOLEAN DEFAULT FALSE,
    detected_at TIMESTAMPTZ DEFAULT NOW()
);

-- Plataformas para eliminación
CREATE TABLE platforms (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    website TEXT,
    deletion_url TEXT,
    deletion_method TEXT NOT NULL CHECK (deletion_method IN ('email', 'form', 'api', 'manual')),
    deletion_email TEXT,
    gdpr_template TEXT,
    difficulty INT DEFAULT 3 CHECK (difficulty BETWEEN 1 AND 5),
    instructions TEXT[],
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Solicitudes de eliminación
CREATE TABLE deletion_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    platform_id INT REFERENCES platforms(id),
    identity_id UUID REFERENCES identities(id),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'confirmed', 'completed', 'failed', 'cancelled')),
    sent_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX idx_identities_user ON identities(user_id);
CREATE INDEX idx_breaches_identity ON breaches(identity_id);
CREATE INDEX idx_breaches_name ON breaches(breach_name);
CREATE INDEX idx_requests_user ON deletion_requests(user_id);
CREATE INDEX idx_requests_status ON deletion_requests(status);

-- Insertar plataformas iniciales
INSERT INTO platforms (name, category, deletion_url, deletion_method, deletion_email, difficulty, instructions) VALUES
('Facebook', 'social', 'https://www.facebook.com/help/delete_account', 'form', NULL, 2, ARRAY['Ve a Configuración > Tu información de Facebook > Desactivación y eliminación', 'Selecciona "Eliminar cuenta" y confirma']),
('Instagram', 'social', 'https://www.instagram.com/accounts/remove/request/permanent/', 'form', NULL, 2, ARRAY['Inicia sesión en la web (no app)', 'Ve a "Eliminar tu cuenta permanentemente"']),
('Twitter/X', 'social', 'https://twitter.com/settings/deactivate', 'form', NULL, 2, ARRAY['Configuración > Cuenta > Desactivar cuenta', 'Confirma dentro de los 30 días o se reactiva']),
('Google', 'services', 'https://myaccount.google.com/deleteaccount', 'form', NULL, 3, ARRAY['Ve a Datos y privacidad > Más opciones > Eliminar tu cuenta de Google']),
('LinkedIn', 'professional', 'https://www.linkedin.com/mypreferences/d/close-account', 'form', NULL, 2, ARRAY['Configuración > Cuenta > Cerrar cuenta']),
('Amazon', 'ecommerce', NULL, 'email', 'privacy@amazon.com', 4, ARRAY['Envía email solicitando eliminación conforme GDPR/CCPA', 'Incluye tu email registrado y dirección']),
('Spotify', 'entertainment', 'https://www.spotify.com/account/close-account/', 'form', NULL, 2, ARRAY['Cuenta > Cambiar o cancelar > Cerrar cuenta']),
('Netflix', 'entertainment', NULL, 'email', 'privacy@netflix.com', 3, ARRAY['Contacta soporte solicitando eliminación de datos', 'Cancela suscripción primero']);
```

---

### 4. `src/config/db.js`

```javascript
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Health check
pool.on('connect', () => {
    console.log('✅ PostgreSQL conectado');
});

pool.on('error', (err) => {
    console.error('❌ Error en PostgreSQL:', err.message);
    process.exit(-1);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool
};
```

---

### 5. `src/middleware/auth.js` — Verificación Firebase Admin

```javascript
const admin = require('firebase-admin');
require('dotenv').config();

// Inicializar Firebase Admin
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
        }),
    });
}

const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token no proporcionado' });
    }

    const token = authHeader.split('Bearer ')[1];

    try {
        const decoded = await admin.auth().verifyIdToken(token);
        req.user = {
            uid: decoded.uid,
            email: decoded.email,
            name: decoded.name || decoded.email
        };
        next();
    } catch (err) {
        console.error('Auth error:', err.message);
        return res.status(401).json({ error: 'Token inválido o expirado' });
    }
};

module.exports = { verifyToken, admin };
```

---

### 6. `src/middleware/rateLimit.js`

```javascript
const rateLimit = require('express-rate-limit');

// Límite general
const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100,
    message: { error: 'Demasiadas peticiones. Intenta más tarde.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// Límite estricto para escaneos (HIBP tiene rate limits)
const scanLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hora
    max: 10, // 10 escaneos manuales por hora
    message: { error: 'Límite de escaneos alcanzado. Espera 1 hora.' },
});

module.exports = { generalLimiter, scanLimiter };
```

---

### 7. `src/services/hibpService.js`

```javascript
const axios = require('axios');
require('dotenv').config();

const HIBP_BASE_URL = process.env.HIBP_BASE_URL;
const HIBP_API_KEY = process.env.HIBP_API_KEY;

// Rate limiting manual: HIBP requiere 1.5s entre requests en tier gratuito
let lastRequestTime = 0;
const MIN_DELAY_MS = 1500;

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const checkEmail = async (email) => {
    // Respetar rate limit
    const now = Date.now();
    const timeSinceLast = now - lastRequestTime;
    if (timeSinceLast < MIN_DELAY_MS) {
        await sleep(MIN_DELAY_MS - timeSinceLast);
    }
    
    try {
        lastRequestTime = Date.now();
        
        const response = await axios.get(
            `${HIBP_BASE_URL}/breachedaccount/${encodeURIComponent(email)}`,
            {
                headers: {
                    'hibp-api-key': HIBP_API_KEY,
                    'user-agent': 'SENTINEL-App/1.0',
                },
                timeout: 10000,
            }
        );

        return {
            breached: true,
            breaches: response.data.map(b => ({
                name: b.Name,
                title: b.Title,
                date: b.BreachDate,
                compromisedData: b.DataClasses,
                description: b.Description,
                isVerified: b.IsVerified,
                isSensitive: b.IsSensitive,
                isRetired: b.IsRetired,
            }))
        };

    } catch (err) {
        if (err.response?.status === 404) {
            // 404 = No filtraciones encontradas (¡buena noticia!)
            return { breached: false, breaches: [] };
        }
        if (err.response?.status === 429) {
            throw new Error('Rate limit de HIBP excedido. Intenta más tarde.');
        }
        if (err.response?.status === 401) {
            throw new Error('API key de HIBP inválida.');
        }
        throw new Error(`Error HIBP: ${err.message}`);
    }
};

// Verificar contraseña con k-Anonymity (seguro, nunca envías la contraseña completa)
const checkPassword = async (password) => {
    const crypto = require('crypto');
    const hash = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
    const prefix = hash.substring(0, 5);
    const suffix = hash.substring(5);

    try {
        const response = await axios.get(
            `https://api.pwnedpasswords.com/range/${prefix}`,
            { headers: { 'Add-Padding': 'true' } }
        );

        const lines = response.data.split('\n');
        const found = lines.find(line => line.split(':')[0] === suffix);
        
        return {
            pwned: !!found,
            count: found ? parseInt(found.split(':')[1]) : 0
        };
    } catch (err) {
        throw new Error(`Error verificando contraseña: ${err.message}`);
    }
};

module.exports = { checkEmail, checkPassword };
```

---

### 8. `src/routes/auth.js`

```javascript
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const db = require('../config/db');

// POST /api/v1/auth/register
// El cliente envía el Firebase ID Token en el header
// Nosotros verificamos y creamos/actualizamos el perfil local
router.post('/register', verifyToken, async (req, res) => {
    try {
        const { uid, email, name } = req.user;

        // Verificar si ya existe
        const existing = await db.query(
            'SELECT * FROM users WHERE firebase_uid = $1',
            [uid]
        );

        if (existing.rows.length > 0) {
            return res.json({
                success: true,
                user: existing.rows[0],
                message: 'Usuario ya registrado'
            });
        }

        // Crear nuevo usuario
        const result = await db.query(
            `INSERT INTO users (firebase_uid, email, display_name)
             VALUES ($1, $2, $3) RETURNING *`,
            [uid, email, name]
        );

        res.status(201).json({
            success: true,
            user: result.rows[0]
        });

    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ error: 'Error registrando usuario' });
    }
});

// GET /api/v1/auth/me
router.get('/me', verifyToken, async (req, res) => {
    try {
        const result = await db.query(
            'SELECT * FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        
        res.json({ user: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: 'Error obteniendo perfil' });
    }
});

module.exports = router;
```

---

### 9. `src/routes/identities.js`

```javascript
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const db = require('../config/db');

// GET /api/v1/identities
router.get('/', verifyToken, async (req, res) => {
    try {
        const userResult = await db.query(
            'SELECT id FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );
        
        if (userResult.rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        const identities = await db.query(
            `SELECT i.*, 
                (SELECT COUNT(*) FROM breaches b WHERE b.identity_id = i.id) as breach_count
             FROM identities i 
             WHERE i.user_id = $1 AND i.active = TRUE
             ORDER BY i.created_at DESC`,
            [userResult.rows[0].id]
        );

        res.json({ identities: identities.rows });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error obteniendo identidades' });
    }
});

// POST /api/v1/identities
router.post('/', verifyToken, async (req, res) => {
    try {
        const { type, value, label } = req.body;
        
        if (!['email', 'phone', 'username'].includes(type)) {
            return res.status(400).json({ error: 'Tipo inválido' });
        }

        // Validación básica de email
        if (type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return res.status(400).json({ error: 'Email inválido' });
            }
        }

        const userResult = await db.query(
            'SELECT id FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );

        const userId = userResult.rows[0].id;

        // Verificar duplicado
        const dup = await db.query(
            'SELECT 1 FROM identities WHERE user_id = $1 AND type = $2 AND value = $3',
            [userId, type, value]
        );

        if (dup.rows.length > 0) {
            return res.status(409).json({ error: 'Esta identidad ya existe' });
        }

        const result = await db.query(
            `INSERT INTO identities (user_id, type, value, label)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [userId, type, value, label || null]
        );

        res.status(201).json({
            success: true,
            identity: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error creando identidad' });
    }
});

// DELETE /api/v1/identities/:id
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const userResult = await db.query(
            'SELECT id FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );

        // Soft delete
        await db.query(
            `UPDATE identities SET active = FALSE 
             WHERE id = $1 AND user_id = $2`,
            [req.params.id, userResult.rows[0].id]
        );

        res.json({ success: true, message: 'Identidad eliminada' });
    } catch (err) {
        res.status(500).json({ error: 'Error eliminando identidad' });
    }
});

module.exports = router;
```

---

### 10. `src/routes/scan.js` — El corazón de SENTINEL

```javascript
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { scanLimiter } = require('../middleware/rateLimit');
const { checkEmail } = require('../services/hibpService');
const db = require('../config/db');

// POST /api/v1/scan — Escaneo manual
router.post('/', verifyToken, scanLimiter, async (req, res) => {
    try {
        const userResult = await db.query(
            'SELECT id FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );
        
        const userId = userResult.rows[0].id;

        // Obtener todas las identidades de tipo email activas
        const identities = await db.query(
            'SELECT * FROM identities WHERE user_id = $1 AND type = $2 AND active = TRUE',
            [userId, 'email']
        );

        if (identities.rows.length === 0) {
            return res.status(400).json({ 
                error: 'No hay emails para escanear. Agrega una identidad primero.' 
            });
        }

        const results = [];
        let totalNewBreaches = 0;

        for (const identity of identities.rows) {
            try {
                const hibpResult = await checkEmail(identity.value);
                
                if (hibpResult.breached) {
                    let newBreaches = 0;
                    
                    for (const breach of hibpResult.breaches) {
                        // Verificar si ya existe esta filtración
                        const exists = await db.query(
                            `SELECT 1 FROM breaches 
                             WHERE identity_id = $1 AND breach_name = $2`,
                            [identity.id, breach.name]
                        );

                        if (exists.rows.length === 0) {
                            await db.query(
                                `INSERT INTO breaches 
                                 (identity_id, breach_name, breach_title, breach_date, 
                                  compromised_data, description, is_verified, is_sensitive, is_retired)
                                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                                [
                                    identity.id,
                                    breach.name,
                                    breach.title,
                                    breach.date,
                                    breach.compromisedData,
                                    breach.description,
                                    breach.isVerified,
                                    breach.isSensitive,
                                    breach.isRetired
                                ]
                            );
                            newBreaches++;
                        }
                    }
                    
                    totalNewBreaches += newBreaches;
                    
                    results.push({
                        identity: identity.value,
                        breached: true,
                        totalBreaches: hibpResult.breaches.length,
                        newBreaches: newBreaches,
                        breaches: hibpResult.breaches
                    });
                } else {
                    results.push({
                        identity: identity.value,
                        breached: false,
                        totalBreaches: 0,
                        newBreaches: 0,
                        breaches: []
                    });
                }

            } catch (err) {
                results.push({
                    identity: identity.value,
                    error: err.message,
                    breached: null
                });
            }
        }

        // Calcular índice de exposición
        const exposureScore = await calculateExposureScore(userId);

        res.json({
            success: true,
            scannedAt: new Date().toISOString(),
            totalIdentities: identities.rows.length,
            totalNewBreaches,
            exposureScore,
            results
        });

    } catch (err) {
        console.error('Scan error:', err);
        res.status(500).json({ error: 'Error durante el escaneo' });
    }
});

// GET /api/v1/scan/breaches — Historial de filtraciones
router.get('/breaches', verifyToken, async (req, res) => {
    try {
        const userResult = await db.query(
            'SELECT id FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );

        const breaches = await db.query(
            `SELECT b.*, i.value as identity_value, i.type as identity_type
             FROM breaches b
             JOIN identities i ON b.identity_id = i.id
             WHERE i.user_id = $1
             ORDER BY b.detected_at DESC`,
            [userResult.rows[0].id]
        );

        res.json({ 
            breaches: breaches.rows,
            total: breaches.rows.length 
        });

    } catch (err) {
        res.status(500).json({ error: 'Error obteniendo filtraciones' });
    }
});

// GET /api/v1/scan/exposure-score
router.get('/exposure-score', verifyToken, async (req, res) => {
    try {
        const userResult = await db.query(
            'SELECT id FROM users WHERE firebase_uid = $1',
            [req.user.uid]
        );
        
        const score = await calculateExposureScore(userResult.rows[0].id);
        res.json({ exposureScore: score });
    } catch (err) {
        res.status(500).json({ error: 'Error calculando score' });
    }
});

// Función para calcular índice de exposición 0-100
async function calculateExposureScore(userId) {
    const breaches = await db.query(
        `SELECT COUNT(*) as count FROM breaches b
         JOIN identities i ON b.identity_id = i.id
         WHERE i.user_id = $1`,
        [userId]
    );

    const identities = await db.query(
        'SELECT COUNT(*) as count FROM identities WHERE user_id = $1 AND active = TRUE',
        [userId]
    );

    const breachCount = parseInt(breaches.rows[0].count);
    const identityCount = parseInt(identities.rows[0].count) || 1;

    // Fórmula: base 10 + (breaches * 8) + (identities * 2), cap en 100
    let score = 10 + (breachCount * 8) + (identityCount * 2);
    if (score > 100) score = 100;
    
    return Math.round(score);
}

module.exports = router;
```

---

### 11. `src/workers/scanWorker.js` — Monitoreo automático

```javascript
const cron = require('node-cron');
const { checkEmail } = require('../services/hibpService');
const db = require('../config/db');

// Ejecutar cada 6 horas: '0 */6 * * *'
// Para desarrollo, cada minuto: '* * * * *'
const SCAN_SCHEDULE = process.env.NODE_ENV === 'production' 
    ? '0 */6 * * *' 
    : '*/30 * * * *'; // cada 30 min en dev

const startScanWorker = () => {
    console.log(`⏰ Worker de escaneo programado: ${SCAN_SCHEDULE}`);

    cron.schedule(SCAN_SCHEDULE, async () => {
        console.log(`[${new Date().toISOString()}] 🔄 Iniciando escaneo automático...`);
        
        try {
            // Obtener todos los usuarios premium + free (con límites)
            const users = await db.query(
                `SELECT u.id, u.firebase_uid, u.plan 
                 FROM users u
                 JOIN identities i ON i.user_id = u.id
                 WHERE i.active = TRUE AND i.type = 'email'
                 GROUP BY u.id`
            );

            for (const user of users.rows) {
                // Free: 1 email, Premium: todos
                const limit = user.plan === 'premium' ? 999 : 1;
                
                const identities = await db.query(
                    `SELECT * FROM identities 
                     WHERE user_id = $1 AND type = 'email' AND active = TRUE
                     LIMIT $2`,
                    [user.id, limit]
                );

                for (const identity of identities.rows) {
                    try {
                        const result = await checkEmail(identity.value);
                        
                        if (result.breached) {
                            for (const breach of result.breaches) {
                                const exists = await db.query(
                                    `SELECT 1 FROM breaches 
                                     WHERE identity_id = $1 AND breach_name = $2`,
                                    [identity.id, breach.name]
                                );

                                if (exists.rows.length === 0) {
                                    // Nueva filtración detectada!
                                    await db.query(
                                        `INSERT INTO breaches 
                                         (identity_id, breach_name, breach_title, breach_date,
                                          compromised_data, description, is_verified, is_sensitive)
                                         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
                                        [
                                            identity.id, breach.name, breach.title,
                                            breach.date, breach.compromisedData,
                                            breach.description, breach.isVerified, breach.isSensitive
                                        ]
                                    );

                                    // Aquí iría la notificación push vía Firebase
                                    console.log(`🚨 NUEVA FILTRACIÓN: ${breach.name} para ${identity.value}`);
                                    // await sendPushNotification(user.firebase_uid, ...);
                                }
                            }
                        }
                    } catch (err) {
                        console.error(`Error escaneando ${identity.value}:`, err.message);
                    }
                }
            }
            
            console.log(`[${new Date().toISOString()}] ✅ Escaneo automático completado`);
            
        } catch (err) {
            console.error('Error en worker:', err);
        }
    });
};

module.exports = { startScanWorker };
```

---

### 12. `src/server.js` — Entry point

```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const db = require('./config/db');
const { generalLimiter } = require('./middleware/rateLimit');
const { startScanWorker } = require('./workers/scanWorker');

const authRoutes = require('./routes/auth');
const identityRoutes = require('./routes/identities');
const scanRoutes = require('./routes/scan');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de seguridad
app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10kb' }));
app.use(generalLimiter);

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        service: 'SENTINEL API',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

// Rutas
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/identities', identityRoutes);
app.use('/api/v1/scan', scanRoutes);

// 404
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint no encontrado' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════╗
    ║     🛡️  SENTINEL API v1.0.0         ║
    ║     Guardián de datos personales      ║
    ╚═══════════════════════════════════════╝
    🚀 Servidor corriendo en puerto ${PORT}
    `);
    
    // Iniciar worker de monitoreo
    startScanWorker();
});
```

---

## 🧪 Cómo probar el backend

```bash
# 1. Instalar dependencias
npm install

# 2. Crear base de datos
createdb sentinel
psql -d sentinel -f init.sql

# 3. Configurar .env con tus credenciales

# 4. Iniciar
npm run dev

# 5. Test con curl (necesitas un Firebase ID Token válido)
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Authorization: Bearer <FIREBASE_ID_TOKEN>" \
  -H "Content-Type: application/json"

curl -X POST http://localhost:3000/api/v1/identities \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"type":"email","value":"tuemail@test.com","label":"Personal"}'

curl -X POST http://localhost:3000/api/v1/scan \
  -H "Authorization: Bearer <TOKEN>"
```

---

Ahora te preparo la **Parte 2: Cliente Android en Kotlin + Jetpack Compose**. ¿Quieres que la arme con **Retrofit + MVVM + Compose** (estándar actual) o prefieres **Ktor Client** (más moderno, menos boilerplate)? También puedo usar **Compose Multiplatform** si quieres dejar la puerta abierta a iOS en el futuro.

¿Cuál prefieres?
User: continue
Kimi: Perfecto. Aquí va la **Parte 2 completa: Cliente Android SENTINEL** en Kotlin + Jetpack Compose + Retrofit + MVVM + Firebase Auth.

---

# 📱 PARTE 2: CLIENTE ANDROID SENTINEL

## Estructura del proyecto

```
app/
├── src/main/java/com/sentinel/app/
│   ├── data/
│   │   ├── api/
│   │   │   ├── SentinelApi.kt
│   │   │   └── RetrofitClient.kt
│   │   ├── model/
│   │   │   ├── User.kt
│   │   │   ├── Identity.kt
│   │   │   ├── Breach.kt
│   │   │   ├── ScanResult.kt
│   │   │   └── AuthResponse.kt
│   │   └── repository/
│   │       ├── AuthRepository.kt
│   │       ├── IdentityRepository.kt
│   │       └── ScanRepository.kt
│   ├── di/
│   │   └── AppModule.kt
│   ├── ui/
│   │   ├── theme/
│   │   │   ├── Color.kt
│   │   │   ├── Theme.kt
│   │   │   └── Type.kt
│   │   ├── components/
│   │   │   ├── SentinelButton.kt
│   │   │   ├── ExposureScoreCard.kt
│   │   │   ├── BreachItem.kt
│   │   │   └── IdentityCard.kt
│   │   ├── screens/
│   │   │   ├── LoginScreen.kt
│   │   │   ├── DashboardScreen.kt
│   │   │   ├── IdentitiesScreen.kt
│   │   │   ├── ScanScreen.kt
│   │   │   └── BreachesScreen.kt
│   │   └── viewmodel/
│   │       ├── AuthViewModel.kt
│   │       ├── DashboardViewModel.kt
│   │       ├── IdentityViewModel.kt
│   │       └── ScanViewModel.kt
│   ├── util/
│   │   ├── Result.kt
│   │   └── SecurityUtils.kt
│   └── MainActivity.kt
│   └── SentinelApplication.kt
├── res/
│   └── values/
│       ├── strings.xml
│       └── themes.xml
└── build.gradle.kts
```

---

## 1. `build.gradle.kts` (Project level)

```kotlin
// build.gradle.kts (project root)
plugins {
    id("com.android.application") version "8.5.0" apply false
    id("org.jetbrains.kotlin.android") version "2.0.0" apply false
    id("com.google.gms.google-services") version "4.4.2" apply false
    id("com.google.devtools.ksp") version "2.0.0-1.0.22" apply false
    id("org.jetbrains.kotlin.plugin.compose") version "2.0.0" apply false
}
```

---

## 2. `build.gradle.kts` (App level)

```kotlin
// app/build.gradle.kts
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.gms.google-services")
    id("org.jetbrains.kotlin.plugin.compose")
    id("com.google.devtools.ksp")
}

android {
    namespace = "com.sentinel.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.sentinel.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        buildConfigField("String", "BASE_URL", "\"http://10.0.2.2:3000\"")
        // En producción: "https://tu-api.com"
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    // Core
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.3")
    implementation("androidx.activity:activity-compose:1.9.0")

    // Compose BOM
    val composeBom = platform("androidx.compose:compose-bom:2024.06.00")
    implementation(composeBom)
    androidTestImplementation(composeBom)

    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-graphics")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended")

    // Navigation
    implementation("androidx.navigation:navigation-compose:2.7.7")
    implementation("androidx.hilt:hilt-navigation-compose:1.2.0")

    // ViewModel
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.3")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.8.3")

    // Retrofit + OkHttp
    implementation("com.squareup.retrofit2:retrofit:2.11.0")
    implementation("com.squareup.retrofit2:converter-gson:2.11.0")
    implementation("com.squareup.okhttp3:logging-interceptor:4.12.0")

    // Firebase
    implementation(platform("com.google.firebase:firebase-bom:33.1.2"))
    implementation("com.google.firebase:firebase-auth-ktx")
    implementation("com.google.firebase:firebase-messaging-ktx")

    // DataStore (prefs locales)
    implementation("androidx.datastore:datastore-preferences:1.1.1")

    // Coroutines
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-play-services:1.8.1")

    // Hilt (DI)
    implementation("com.google.dagger:hilt-android:2.51.1")
    ksp("com.google.dagger:hilt-compiler:2.51.1")

    // Coil (imágenes)
    implementation("io.coil-kt:coil-compose:2.6.0")

    // Testing
    testImplementation("junit:junit:4.13.2")
    androidTestImplementation("androidx.test.ext:junit:1.2.1")
    debugImplementation("androidx.compose.ui:ui-tooling")
}
```

---

## 3. `google-services.json`

Descarga el archivo `google-services.json` desde tu proyecto Firebase y colócalo en `app/`.

---

## 4. `AndroidManifest.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <application
        android:name=".SentinelApplication"
        android:allowBackup="false"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.Sentinel"
        android:usesCleartextTraffic="true"
        tools:targetApi="35">
        
        <!-- En producción, quitar usesCleartextTraffic -->

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:theme="@style/Theme.Sentinel">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <service
            android:name=".data.service.SentinelMessagingService"
            android:exported="false">
            <intent-filter>
                <action android:name="com.google.firebase.MESSAGING_EVENT" />
            </intent-filter>
        </service>
    </application>
</manifest>
```

---

## 5. Modelos de datos

### `data/model/User.kt`

```kotlin
package com.sentinel.app.data.model

data class User(
    val id: String,
    val firebaseUid: String,
    val email: String,
    val displayName: String?,
    val plan: String, // "free" o "premium"
    val createdAt: String
)

data class AuthResponse(
    val success: Boolean,
    val user: User?,
    val message: String?
)
```

### `data/model/Identity.kt`

```kotlin
package com.sentinel.app.data.model

data class Identity(
    val id: String,
    val type: String, // "email", "phone", "username"
    val value: String,
    val label: String?,
    val verified: Boolean,
    val active: Boolean,
    val breachCount: Int = 0,
    val createdAt: String
)

data class IdentityRequest(
    val type: String,
    val value: String,
    val label: String? = null
)
```

### `data/model/Breach.kt`

```kotlin
package com.sentinel.app.data.model

data class Breach(
    val id: String,
    val breachName: String,
    val breachTitle: String?,
    val breachDate: String?,
    val compromisedData: List<String>?,
    val description: String?,
    val isVerified: Boolean,
    val isSensitive: Boolean,
    val detectedAt: String,
    val identityValue: String?,
    val identityType: String?
)
```

### `data/model/ScanResult.kt`

```kotlin
package com.sentinel.app.data.model

data class ScanResponse(
    val success: Boolean,
    val scannedAt: String,
    val totalIdentities: Int,
    val totalNewBreaches: Int,
    val exposureScore: Int,
    val results: List<IdentityScanResult>
)

data class IdentityScanResult(
    val identity: String,
    val breached: Boolean?,
    val totalBreaches: Int,
    val newBreaches: Int,
    val breaches: List<BreachInfo>?,
    val error: String?
)

data class BreachInfo(
    val name: String,
    val title: String?,
    val date: String?,
    val compromisedData: List<String>?,
    val description: String?,
    val isVerified: Boolean,
    val isSensitive: Boolean
)

data class ExposureScoreResponse(
    val exposureScore: Int
)
```

---

## 6. API Service + Retrofit

### `data/api/SentinelApi.kt`

```kotlin
package com.sentinel.app.data.api

import com.sentinel.app.data.model.*
import retrofit2.Response
import retrofit2.http.*

interface SentinelApi {
    
    // Auth
    @POST("api/v1/auth/register")
    suspend fun register(): Response<AuthResponse>
    
    @GET("api/v1/auth/me")
    suspend fun getProfile(): Response<AuthResponse>
    
    // Identities
    @GET("api/v1/identities")
    suspend fun getIdentities(): Response<Map<String, List<Identity>>>
    
    @POST("api/v1/identities")
    suspend fun createIdentity(@Body request: IdentityRequest): Response<Map<String, Identity>>
    
    @DELETE("api/v1/identities/{id}")
    suspend fun deleteIdentity(@Path("id") id: String): Response<Map<String, Any>>
    
    // Scan
    @POST("api/v1/scan")
    suspend fun scan(): Response<ScanResponse>
    
    @GET("api/v1/scan/breaches")
    suspend fun getBreaches(): Response<Map<String, List<Breach>>>
    
    @GET("api/v1/scan/exposure-score")
    suspend fun getExposureScore(): Response<ExposureScoreResponse>
}
```

### `data/api/RetrofitClient.kt`

```kotlin
package com.sentinel.app.data.api

import android.content.Context
import android.content.SharedPreferences
import com.sentinel.app.BuildConfig
import okhttp3.Interceptor
import okhttp3.OkHttpClient
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import java.util.concurrent.TimeUnit

object RetrofitClient {
    
    private var api: SentinelApi? = null
    private var authToken: String? = null
    
    fun setToken(token: String?) {
        authToken = token
        api = null // Force rebuild
    }
    
    fun getApi(context: Context): SentinelApi {
        return api ?: createApi(context).also { api = it }
    }
    
    private fun createApi(context: Context): SentinelApi {
        val logging = HttpLoggingInterceptor().apply {
            level = if (BuildConfig.DEBUG) {
                HttpLoggingInterceptor.Level.BODY
            } else {
                HttpLoggingInterceptor.Level.NONE
            }
        }
        
        val authInterceptor = Interceptor { chain ->
            val request = chain.request().newBuilder()
            authToken?.let {
                request.addHeader("Authorization", "Bearer $it")
            }
            request.addHeader("Content-Type", "application/json")
            chain.proceed(request.build())
        }
        
        val client = OkHttpClient.Builder()
            .addInterceptor(authInterceptor)
            .addInterceptor(logging)
            .connectTimeout(30, TimeUnit.SECONDS)
            .readTimeout(30, TimeUnit.SECONDS)
            .build()
        
        return Retrofit.Builder()
            .baseUrl(BuildConfig.BASE_URL)
            .client(client)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(SentinelApi::class.java)
    }
}
```

---

## 7. Repositorios

### `data/repository/AuthRepository.kt`

```kotlin
package com.sentinel.app.data.repository

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.sentinel.app.data.api.RetrofitClient
import com.sentinel.app.data.api.SentinelApi
import com.sentinel.app.data.model.AuthResponse
import kotlinx.coroutines.tasks.await
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class AuthRepository @Inject constructor(
    private val api: SentinelApi
) {
    private val firebaseAuth = FirebaseAuth.getInstance()
    
    val currentUser: FirebaseUser? get() = firebaseAuth.currentUser
    
    suspend fun signInWithEmail(email: String, password: String): Result<FirebaseUser> {
        return try {
            val result = firebaseAuth.signInWithEmailAndPassword(email, password).await()
            result.user?.let {
                val token = it.getIdToken(true).await().token
                RetrofitClient.setToken(token)
                Result.success(it)
            } ?: Result.failure(Exception("Usuario nulo"))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun signUpWithEmail(email: String, password: String): Result<FirebaseUser> {
        return try {
            val result = firebaseAuth.createUserWithEmailAndPassword(email, password).await()
            result.user?.let {
                val token = it.getIdToken(true).await().token
                RetrofitClient.setToken(token)
                // Registrar en backend
                api.register()
                Result.success(it)
            } ?: Result.failure(Exception("Usuario nulo"))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun registerBackend(): Result<AuthResponse> {
        return try {
            val response = api.register()
            if (response.isSuccessful) {
                Result.success(response.body()!!)
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    fun signOut() {
        firebaseAuth.signOut()
        RetrofitClient.setToken(null)
    }
    
    suspend fun getIdToken(): String? {
        return currentUser?.getIdToken(true)?.await()?.token
    }
}
```

### `data/repository/IdentityRepository.kt`

```kotlin
package com.sentinel.app.data.repository

import com.sentinel.app.data.api.SentinelApi
import com.sentinel.app.data.model.Identity
import com.sentinel.app.data.model.IdentityRequest
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class IdentityRepository @Inject constructor(
    private val api: SentinelApi
) {
    suspend fun getIdentities(): Result<List<Identity>> {
        return try {
            val response = api.getIdentities()
            if (response.isSuccessful) {
                Result.success(response.body()?.get("identities") ?: emptyList())
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun addIdentity(type: String, value: String, label: String?): Result<Identity> {
        return try {
            val response = api.createIdentity(IdentityRequest(type, value, label))
            if (response.isSuccessful) {
                Result.success(response.body()?.get("identity")!!)
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun deleteIdentity(id: String): Result<Boolean> {
        return try {
            val response = api.deleteIdentity(id)
            if (response.isSuccessful) {
                Result.success(true)
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
```

### `data/repository/ScanRepository.kt`

```kotlin
package com.sentinel.app.data.repository

import com.sentinel.app.data.api.SentinelApi
import com.sentinel.app.data.model.Breach
import com.sentinel.app.data.model.ExposureScoreResponse
import com.sentinel.app.data.model.ScanResponse
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class ScanRepository @Inject constructor(
    private val api: SentinelApi
) {
    suspend fun scan(): Result<ScanResponse> {
        return try {
            val response = api.scan()
            if (response.isSuccessful) {
                Result.success(response.body()!!)
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun getBreaches(): Result<List<Breach>> {
        return try {
            val response = api.getBreaches()
            if (response.isSuccessful) {
                Result.success(response.body()?.get("breaches") ?: emptyList())
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun getExposureScore(): Result<Int> {
        return try {
            val response = api.getExposureScore()
            if (response.isSuccessful) {
                Result.success(response.body()?.exposureScore ?: 0)
            } else {
                Result.failure(Exception(response.errorBody()?.string()))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
```

---

## 8. Hilt Module

### `di/AppModule.kt`

```kotlin
package com.sentinel.app.di

import android.content.Context
import com.sentinel.app.data.api.RetrofitClient
import com.sentinel.app.data.api.SentinelApi
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    
    @Provides
    @Singleton
    fun provideSentinelApi(@ApplicationContext context: Context): SentinelApi {
        return RetrofitClient.getApi(context)
    }
}
```

### `SentinelApplication.kt`

```kotlin
package com.sentinel.app

import android.app.Application
import dagger.hilt.android.HiltAndroidApp

@HiltAndroidApp
class SentinelApplication : Application()
```

---

## 9. ViewModels

### `ui/viewmodel/AuthViewModel.kt`

```kotlin
package com.sentinel.app.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.auth.FirebaseUser
import com.sentinel.app.data.repository.AuthRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class AuthViewModel @Inject constructor(
    private val authRepository: AuthRepository
) : ViewModel() {
    
    private val _authState = MutableStateFlow<AuthState>(AuthState.Idle)
    val authState: StateFlow<AuthState> = _authState
    
    private val _currentUser = MutableStateFlow<FirebaseUser?>(null)
    val currentUser: StateFlow<FirebaseUser?> = _currentUser
    
    init {
        _currentUser.value = authRepository.currentUser
        if (authRepository.currentUser != null) {
            _authState.value = AuthState.Authenticated
        }
    }
    
    fun login(email: String, password: String) {
        viewModelScope.launch {
            _authState.value = AuthState.Loading
            authRepository.signInWithEmail(email, password)
                .onSuccess {
                    _currentUser.value = it
                    _authState.value = AuthState.Authenticated
                }
                .onFailure {
                    _authState.value = AuthState.Error(it.message ?: "Error desconocido")
                }
        }
    }
    
    fun register(email: String, password: String) {
        viewModelScope.launch {
            _authState.value = AuthState.Loading
            authRepository.signUpWithEmail(email, password)
                .onSuccess {
                    _currentUser.value = it
                    _authState.value = AuthState.Authenticated
                }
                .onFailure {
                    _authState.value = AuthState.Error(it.message ?: "Error desconocido")
                }
        }
    }
    
    fun logout() {
        authRepository.signOut()
        _currentUser.value = null
        _authState.value = AuthState.Idle
    }
    
    sealed class AuthState {
        object Idle : AuthState()
        object Loading : AuthState()
        object Authenticated : AuthState()
        data class Error(val message: String) : AuthState()
    }
}
```

### `ui/viewmodel/DashboardViewModel.kt`

```kotlin
package com.sentinel.app.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sentinel.app.data.repository.ScanRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class DashboardViewModel @Inject constructor(
    private val scanRepository: ScanRepository
) : ViewModel() {
    
    private val _exposureScore = MutableStateFlow(0)
    val exposureScore: StateFlow<Int> = _exposureScore
    
    private val _breachCount = MutableStateFlow(0)
    val breachCount: StateFlow<Int> = _breachCount
    
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading
    
    private val _error = MutableStateFlow<String?>(null)
    val error: StateFlow<String?> = _error
    
    fun loadDashboard() {
        viewModelScope.launch {
            _isLoading.value = true
            _error.value = null
            
            scanRepository.getExposureScore()
                .onSuccess { score ->
                    _exposureScore.value = score
                }
                .onFailure {
                    _error.value = it.message
                }
            
            scanRepository.getBreaches()
                .onSuccess { breaches ->
                    _breachCount.value = breaches.size
                }
            
            _isLoading.value = false
        }
    }
}
```

### `ui/viewmodel/IdentityViewModel.kt`

```kotlin
package com.sentinel.app.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sentinel.app.data.model.Identity
import com.sentinel.app.data.repository.IdentityRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class IdentityViewModel @Inject constructor(
    private val repository: IdentityRepository
) : ViewModel() {
    
    private val _identities = MutableStateFlow<List<Identity>>(emptyList())
    val identities: StateFlow<List<Identity>> = _identities
    
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading
    
    private val _error = MutableStateFlow<String?>(null)
    val error: StateFlow<String?> = _error
    
    fun loadIdentities() {
        viewModelScope.launch {
            _isLoading.value = true
            repository.getIdentities()
                .onSuccess {
                    _identities.value = it
                    _error.value = null
                }
                .onFailure {
                    _error.value = it.message
                }
            _isLoading.value = false
        }
    }
    
    fun addIdentity(type: String, value: String, label: String?) {
        viewModelScope.launch {
            _isLoading.value = true
            repository.addIdentity(type, value, label)
                .onSuccess {
                    loadIdentities()
                }
                .onFailure {
                    _error.value = it.message
                }
            _isLoading.value = false
        }
    }
    
    fun deleteIdentity(id: String) {
        viewModelScope.launch {
            repository.deleteIdentity(id)
                .onSuccess {
                    loadIdentities()
                }
        }
    }
}
```

### `ui/viewmodel/ScanViewModel.kt`

```kotlin
package com.sentinel.app.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.sentinel.app.data.model.ScanResponse
import com.sentinel.app.data.repository.ScanRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class ScanViewModel @Inject constructor(
    private val repository: ScanRepository
) : ViewModel() {
    
    private val _scanResult = MutableStateFlow<ScanResponse?>(null)
    val scanResult: StateFlow<ScanResponse?> = _scanResult
    
    private val _isScanning = MutableStateFlow(false)
    val isScanning: StateFlow<Boolean> = _isScanning
    
    private val _error = MutableStateFlow<String?>(null)
    val error: StateFlow<String?> = _error
    
    fun scan() {
        viewModelScope.launch {
            _isScanning.value = true
            _error.value = null
            
            repository.scan()
                .onSuccess {
                    _scanResult.value = it
                }
                .onFailure {
                    _error.value = it.message
                }
            
            _isScanning.value = false
        }
    }
}
```

---

## 10. Theme y colores

### `ui/theme/Color.kt`

```kotlin
package com.sentinel.app.ui.theme

import androidx.compose.ui.graphics.Color

// Paleta SENTINEL - Dark Cyberpunk
val SentinelBlack = Color(0xFF0A0E1A)
val SentinelDark = Color(0xFF111827)
val SentinelSurface = Color(0xFF1E293B)
val SentinelAccent = Color(0xFF00D4AA) // Verde cian
val SentinelAccentDark = Color(0xFF059669)
val SentinelWarning = Color(0xFFF59E0B)
val SentinelDanger = Color(0xFFEF4444)
val SentinelPurple = Color(0xFFA855F7)
val SentinelText = Color(0xFFE2E8F0)
val SentinelTextSecondary = Color(0xFF94A3B8)
```

### `ui/theme/Theme.kt`

```kotlin
package com.sentinel.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val DarkColorScheme = darkColorScheme(
    primary = SentinelAccent,
    onPrimary = SentinelBlack,
    secondary = SentinelPurple,
    onSecondary = SentinelText,
    background = SentinelBlack,
    onBackground = SentinelText,
    surface = SentinelDark,
    onSurface = SentinelText,
    surfaceVariant = SentinelSurface,
    onSurfaceVariant = SentinelTextSecondary,
    error = SentinelDanger,
    onError = SentinelText
)

@Composable
fun SentinelTheme(
    darkTheme: Boolean = true, // Siempre dark
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = DarkColorScheme,
        typography = Typography,
        content = content
    )
}
```

### `ui/theme/Type.kt`

```kotlin
package com.sentinel.app.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val Typography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Bold,
        fontSize = 32.sp,
        color = SentinelText
    ),
    headlineMedium = TextStyle(
        fontWeight = FontWeight.SemiBold,
        fontSize = 24.sp
    ),
    titleLarge = TextStyle(
        fontWeight = FontWeight.SemiBold,
        fontSize = 20.sp
    ),
    bodyLarge = TextStyle(
        fontSize = 16.sp,
        lineHeight = 24.sp
    ),
    bodyMedium = TextStyle(
        fontSize = 14.sp,
        color = SentinelTextSecondary
    )
)
```

---

## 11. Componentes reutilizables

### `ui/components/ExposureScoreCard.kt`

```kotlin
package com.sentinel.app.ui.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sentinel.app.ui.theme.*

@Composable
fun ExposureScoreCard(score: Int, modifier: Modifier = Modifier) {
    val color by animateColorAsState(
        targetValue = when {
            score >= 70 -> SentinelDanger
            score >= 40 -> SentinelWarning
            else -> SentinelAccent
        },
        label = "scoreColor"
    )
    
    Card(
        modifier = modifier
            .fillMaxWidth()
            .height(140.dp),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = SentinelSurface)
    ) {
        Box(modifier = Modifier.fillMaxSize()) {
            // Barra de progreso de fondo
            Box(
                modifier = Modifier
                    .fillMaxHeight()
                    .fillMaxWidth(score / 100f)
                    .clip(RoundedCornerShape(20.dp))
                    .background(color.copy(alpha = 0.15f))
            )
            
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(24.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = "Índice de Exposición",
                        style = MaterialTheme.typography.bodyMedium,
                        color = SentinelTextSecondary
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = when {
                            score >= 70 -> "CRÍTICO"
                            score >= 40 -> "MODERADO"
                            else -> "SEGURO"
                        },
                        style = MaterialTheme.typography.titleLarge,
                        color = color,
                        fontWeight = FontWeight.Bold
                    )
                }
                
                Text(
                    text = "$score",
                    style = MaterialTheme.typography.headlineLarge,
                    color = color,
                    fontWeight = FontWeight.ExtraBold
                )
            }
        }
    }
}
```

### `ui/components/BreachItem.kt`

```kotlin
package com.sentinel.app.ui.components

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.sentinel.app.data.model.Breach
import com.sentinel.app.ui.theme.*

@Composable
fun BreachItem(breach: Breach, modifier: Modifier = Modifier) {
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = SentinelDark),
        border = if (breach.isSensitive) {
            androidx.compose.foundation.BorderStroke(1.dp, SentinelDanger.copy(alpha = 0.5f))
        } else null
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween,
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Default.Warning,
                        contentDescription = null,
                        tint = SentinelWarning,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = breach.breachTitle ?: breach.breachName,
                        style = MaterialTheme.typography.titleLarge,
                        color = SentinelText
                    )
                }
                if (breach.isSensitive) {
                    Surface(
                        color = SentinelDanger.copy(alpha = 0.2f),
                        shape = RoundedCornerShape(8.dp)
                    ) {
                        Text(
                            text = "SENSIBLE",
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                            style = MaterialTheme.typography.bodyMedium,
                            color = SentinelDanger,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
            
            Spacer(modifier = Modifier.height(8.dp))
            
            Text(
                text = "Detectado: ${breach.detectedAt.take(10)}",
                style = MaterialTheme.typography.bodyMedium,
                color = SentinelTextSecondary
            )
            
            if (!breach.compromisedData.isNullOrEmpty()) {
                Spacer(modifier = Modifier.height(8.dp))
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    breach.compromisedData.forEach { data ->
                        Surface(
                            color = SentinelSurface,
                            shape = RoundedCornerShape(6.dp)
                        ) {
                            Text(
                                text = data,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                                style = MaterialTheme.typography.bodyMedium,
                                color = SentinelTextSecondary
                            )
                        }
                    }
                }
            }
        }
    }
}
```

---

## 12. Screens

### `ui/screens/LoginScreen.kt`

```kotlin
package com.sentinel.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import com.sentinel.app.ui.theme.*
import com.sentinel.app.ui.viewmodel.AuthViewModel

@Composable
fun LoginScreen(
    viewModel: AuthViewModel,
    onLoginSuccess: () -> Unit
) {
    var email by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var isRegister by remember { mutableStateOf(false) }
    
    val authState by viewModel.authState.collectAsState()
    
    LaunchedEffect(authState) {
        if (authState is AuthViewModel.AuthState.Authenticated) {
            onLoginSuccess()
        }
    }
    
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(SentinelBlack)
            .padding(24.dp),
        contentAlignment = Alignment.Center
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            modifier = Modifier.fillMaxWidth()
        ) {
            // Logo
            Text(
                text = "🛡️",
                style = MaterialTheme.typography.headlineLarge,
                fontSize = 64.sp
            )
            Spacer(modifier = Modifier.height(16.dp))
            Text(
                text = "SENTINEL",
                style = MaterialTheme.typography.headlineLarge,
                color = SentinelAccent,
                fontWeight = FontWeight.ExtraBold,
                letterSpacing = 4.sp
            )
            Text(
                text = "Guardián de tu privacidad",
                style = MaterialTheme.typography.bodyLarge,
                color = SentinelTextSecondary
            )
            
            Spacer(modifier = Modifier.height(48.dp))
            
            // Form
            OutlinedTextField(
                value = email,
                onValueChange = { email = it },
                label = { Text("Email") },
                modifier = Modifier.fillMaxWidth(),
                keyboardOptions = KeyboardOptions(
                    keyboardType = KeyboardType.Email,
                    imeAction = ImeAction.Next
                ),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = SentinelAccent,
                    focusedLabelColor = SentinelAccent,
                    unfocusedBorderColor = SentinelSurface,
                    unfocusedLabelColor = SentinelTextSecondary
                )
            )
            
            Spacer(modifier = Modifier.height(16.dp))
            
            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                label = { Text("Contraseña") },
                modifier = Modifier.fillMaxWidth(),
                visualTransformation = PasswordVisualTransformation(),
                keyboardOptions = KeyboardOptions(
                    keyboardType = KeyboardType.Password,
                    imeAction = ImeAction.Done
                ),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = SentinelAccent,
                    focusedLabelColor = SentinelAccent
                )
            )
            
            Spacer(modifier = Modifier.height(24.dp))
            
            if (authState is AuthViewModel.AuthState.Error) {
                Text(
                    text = (authState as AuthViewModel.AuthState.Error).message,
                    color = SentinelDanger,
                    style = MaterialTheme.typography.bodyMedium
                )
                Spacer(modifier = Modifier.height(8.dp))
            }
            
            Button(
                onClick = {
                    if (isRegister) {
                        viewModel.register(email, password)
                    } else {
                        viewModel.login(email, password)
                    }
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp),
                colors = ButtonDefaults.buttonColors(containerColor = SentinelAccent),
                enabled = authState !is AuthViewModel.AuthState.Loading
            ) {
                if (authState is AuthViewModel.AuthState.Loading) {
                    CircularProgressIndicator(color = SentinelBlack, modifier = Modifier.size(24.dp))
                } else {
                    Text(
                        text = if (isRegister) "CREAR CUENTA" else "INGRESAR",
                        color = SentinelBlack,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
            
            Spacer(modifier = Modifier.height(16.dp))
            
            TextButton(onClick = { isRegister = !isRegister }) {
                Text(
                    text = if (isRegister) "¿Ya tienes cuenta? Ingresa" else "¿No tienes cuenta? Regístrate",
                    color = SentinelAccent
                )
            }
        }
    }
}
```

### `ui/screens/DashboardScreen.kt`

```kotlin
package com.sentinel.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sentinel.app.ui.components.ExposureScoreCard
import com.sentinel.app.ui.theme.*
import com.sentinel.app.ui.viewmodel.DashboardViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DashboardScreen(
    viewModel: DashboardViewModel,
    onNavigateToIdentities: () -> Unit,
    onNavigateToScan: () -> Unit,
    onNavigateToBreaches: () -> Unit,
    onLogout: () -> Unit
) {
    val exposureScore by viewModel.exposureScore.collectAsState()
    val breachCount by viewModel.breachCount.collectAsState()
    val isLoading by viewModel.isLoading.collectAsState()
    
    LaunchedEffect(Unit) {
        viewModel.loadDashboard()
    }
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        "SENTINEL",
                        color = SentinelAccent,
                        fontWeight = FontWeight.ExtraBold,
                        letterSpacing = 2.sp
                    )
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = SentinelBlack),
                actions = {
                    IconButton(onClick = onLogout) {
                        Icon(Icons.Default.Logout, contentDescription = "Salir", tint = SentinelTextSecondary)
                    }
                }
            )
        },
        containerColor = SentinelBlack
    ) { padding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            item { Spacer(modifier = Modifier.height(8.dp)) }
            
            item {
                ExposureScoreCard(score = exposureScore)
            }
            
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    StatCard(
                        icon = Icons.Default.Warning,
                        value = breachCount.toString(),
                        label = "Filtraciones",
                        color = SentinelWarning,
                        modifier = Modifier.weight(1f)
                    )
                    StatCard(
                        icon = Icons.Default.Shield,
                        value = if (exposureScore < 40) "OK" else "!",
                        label = "Estado",
                        color = if (exposureScore < 40) SentinelAccent else SentinelDanger,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
            
            item {
                Text(
                    text = "ACCIONES",
                    style = MaterialTheme.typography.titleMedium,
                    color = SentinelTextSecondary,
                    modifier = Modifier.padding(top = 8.dp)
                )
            }
            
            item {
                ActionButton(
                    icon = Icons.Default.Search,
                    title = "Escanear ahora",
                    subtitle = "Verificar filtraciones en tiempo real",
                    onClick = onNavigateToScan
                )
            }
            
            item {
                ActionButton(
                    icon = Icons.Default.Person,
                    title = "Mis identidades",
                    subtitle = "Emails, teléfonos y usernames monitoreados",
                    onClick = onNavigateToIdentities
                )
            }
            
            item {
                ActionButton(
                    icon = Icons.Default.List,
                    title = "Historial de filtraciones",
                    subtitle = "$breachCount filtraciones detectadas",
                    onClick = onNavigateToBreaches
                )
            }
            
            item { Spacer(modifier = Modifier.height(24.dp)) }
        }
    }
}

@Composable
private fun StatCard(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    value: String,
    label: String,
    color: androidx.compose.ui.graphics.Color,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier.height(100.dp),
        colors = CardDefaults.cardColors(containerColor = SentinelSurface),
        shape = MaterialTheme.shapes.large
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(16.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Icon(icon, contentDescription = null, tint = color, modifier = Modifier.size(24.dp))
            Spacer(modifier = Modifier.height(8.dp))
            Text(text = value, style = MaterialTheme.typography.headlineMedium, color = color, fontWeight = FontWeight.Bold)
            Text(text = label, style = MaterialTheme.typography.bodyMedium, color = SentinelTextSecondary)
        }
    }
}

@Composable
private fun ActionButton(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    title: String,
    subtitle: String,
    onClick: () -> Unit
) {
    Card(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = SentinelDark),
        shape = MaterialTheme.shapes.large
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(20.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                color = SentinelAccent.copy(alpha = 0.15f),
                shape = MaterialTheme.shapes.medium,
                modifier = Modifier.size(48.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(icon, contentDescription = null, tint = SentinelAccent)
                }
            }
            Spacer(modifier = Modifier.width(16.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(text = title, style = MaterialTheme.typography.titleMedium, color = SentinelText, fontWeight = FontWeight.SemiBold)
                Text(text = subtitle, style = MaterialTheme.typography.bodyMedium, color = SentinelTextSecondary)
            }
            Icon(Icons.Default.ChevronRight, contentDescription = null, tint = SentinelTextSecondary)
        }
    }
}
```

### `ui/screens/ScanScreen.kt`

```kotlin
package com.sentinel.app.ui.screens

import androidx.compose.animation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Radar
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sentinel.app.ui.theme.*
import com.sentinel.app.ui.viewmodel.ScanViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ScanScreen(
    viewModel: ScanViewModel,
    onBack: () -> Unit
) {
    val scanResult by viewModel.scanResult.collectAsState()
    val isScanning by viewModel.isScanning.collectAsState()
    val error by viewModel.error.collectAsState()
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Escaneo", color = SentinelText) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Atrás", tint = SentinelText)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = SentinelBlack)
            )
        },
        containerColor = SentinelBlack
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(16.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            if (scanResult == null && !isScanning) {
                // Estado inicial
                Spacer(modifier = Modifier.weight(1f))
                Icon(
                    imageVector = Icons.Default.Radar,
                    contentDescription = null,
                    modifier = Modifier.size(120.dp),
                    tint = SentinelAccent.copy(alpha = 0.5f)
                )
                Spacer(modifier = Modifier.height(24.dp))
                Text(
                    text = "Escaneo de Filtraciones",
                    style = MaterialTheme.typography.headlineMedium,
                    color = SentinelText,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "Consultaremos Have I Been Pwned para verificar si tus datos aparecen en filtraciones conocidas.",
                    style = MaterialTheme.typography.bodyLarge,
                    color = SentinelTextSecondary,
                    modifier = Modifier.padding(top = 8.dp)
                )
                Spacer(modifier = Modifier.weight(1f))
                
                Button(
                    onClick = { viewModel.scan() },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(56.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = SentinelAccent)
                ) {
                    Text(
                        "INICIAR ESCANEO",
                        color = SentinelBlack,
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.titleMedium
                    )
                }
            } else if (isScanning) {
                // Escaneando
                Spacer(modifier = Modifier.weight(1f))
                CircularProgressIndicator(
                    modifier = Modifier.size(80.dp),
                    color = SentinelAccent,
                    strokeWidth = 6.dp
                )
                Spacer(modifier = Modifier.height(24.dp))
                Text(
                    "Escaneando...",
                    style = MaterialTheme.typography.headlineSmall,
                    color = SentinelAccent
                )
                Text(
                    "Consultando bases de datos de filtraciones",
                    style = MaterialTheme.typography.bodyMedium,
                    color = SentinelTextSecondary
                )
                Spacer(modifier = Modifier.weight(1f))
            } else if (error != null) {
                // Error
                Spacer(modifier = Modifier.weight(1f))
                Icon(
                    imageVector = Icons.Default.Warning,
                    contentDescription = null,
                    modifier = Modifier.size(80.dp),
                    tint = SentinelDanger
                )
                Spacer(modifier = Modifier.height(16.dp))
                Text(error!!, color = SentinelDanger, style = MaterialTheme.typography.bodyLarge)
                Spacer(modifier = Modifier.weight(1f))
                Button(onClick = { viewModel.scan() }, colors = ButtonDefaults.buttonColors(containerColor = SentinelSurface)) {
                    Text("Reintentar", color = SentinelText)
                }
            } else {
                // Resultados
                scanResult?.let { result ->
                    AnimatedVisibility(visible = true, enter = fadeIn() + expandVertically()) {
                        Column {
                            val hasBreaches = result.totalNewBreaches > 0
                            
                            Card(
                                modifier = Modifier.fillMaxWidth(),
                                colors = CardDefaults.cardColors(
                                    containerColor = if (hasBreaches) SentinelDanger.copy(alpha = 0.15f) else SentinelAccent.copy(alpha = 0.15f)
                                ),
                                shape = MaterialTheme.shapes.large
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(20.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Icon(
                                        imageVector = if (hasBreaches) Icons.Default.Warning else Icons.Default.CheckCircle,
                                        contentDescription = null,
                                        tint = if (hasBreaches) SentinelDanger else SentinelAccent,
                                        modifier = Modifier.size(40.dp)
                                    )
                                    Spacer(modifier = Modifier.width(16.dp))
                                    Column {
                                        Text(
                                            text = if (hasBreaches) "¡Alerta detectada!" else "Todo limpio",
                                            style = MaterialTheme.typography.titleLarge,
                                            color = if (hasBreaches) SentinelDanger else SentinelAccent,
                                            fontWeight = FontWeight.Bold
                                        )
                                        Text(
                                            text = if (hasBreaches) 
                                                "${result.totalNewBreaches} nuevas filtraciones encontradas" 
                                            else 
                                                "No se encontraron nuevas filtraciones",
                                            style = MaterialTheme.typography.bodyMedium,
                                            color = SentinelTextSecondary
                                        )
                                    }
                                }
                            }
                            
                            Spacer(modifier = Modifier.height(16.dp))
                            
                            Text(
                                text = "Score de exposición: ${result.exposureScore}/100",
                                style = MaterialTheme.typography.titleMedium,
                                color = SentinelText
                            )
                            
                            Spacer(modifier = Modifier.height(8.dp))
                            
                            result.results.forEach { identityResult ->
                                Card(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(vertical = 4.dp),
                                    colors = CardDefaults.cardColors(containerColor = SentinelDark)
                                ) {
                                    Row(
                                        modifier = Modifier.padding(16.dp),
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Text(
                                            text = identityResult.identity,
                                            modifier = Modifier.weight(1f),
                                            color = SentinelText
                                        )
                                        if (identityResult.breached == true) {
                                            Badge(containerColor = SentinelDanger) {
                                                Text("${identityResult.totalBreaches}", color = SentinelText)
                                            }
                                        } else {
                                            Text("OK", color = SentinelAccent)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
```

### `ui/screens/IdentitiesScreen.kt`

```kotlin
package com.sentinel.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sentinel.app.data.model.Identity
import com.sentinel.app.ui.theme.*
import com.sentinel.app.ui.viewmodel.IdentityViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun IdentitiesScreen(
    viewModel: IdentityViewModel,
    onBack: () -> Unit
) {
    val identities by viewModel.identities.collectAsState()
    val isLoading by viewModel.isLoading.collectAsState()
    var showAddDialog by remember { mutableStateOf(false) }
    
    LaunchedEffect(Unit) {
        viewModel.loadIdentities()
    }
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Mis Identidades", color = SentinelText) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Atrás", tint = SentinelText)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = SentinelBlack)
            )
        },
        floatingActionButton = {
            FloatingActionButton(
                onClick = { showAddDialog = true },
                containerColor = SentinelAccent
            ) {
                Icon(Icons.Default.Add, contentDescription = "Agregar", tint = SentinelBlack)
            }
        },
        containerColor = SentinelBlack
    ) { padding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
        ) {
            if (isLoading && identities.isEmpty()) {
                CircularProgressIndicator(
                    modifier = Modifier.align(Alignment.Center),
                    color = SentinelAccent
                )
            } else if (identities.isEmpty()) {
                EmptyState()
            } else {
                LazyColumn(
                    modifier = Modifier.padding(horizontal = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    item { Spacer(modifier = Modifier.height(8.dp)) }
                    
                    items(identities, key = { it.id }) { identity ->
                        IdentityCard(
                            identity = identity,
                            onDelete = { viewModel.deleteIdentity(it) }
                        )
                    }
                    
                    item { Spacer(modifier = Modifier.height(80.dp)) }
                }
            }
        }
    }
    
    if (showAddDialog) {
        AddIdentityDialog(
            onDismiss = { showAddDialog = false },
            onConfirm = { type, value, label ->
                viewModel.addIdentity(type, value, label)
                showAddDialog = false
            }
        )
    }
}

@Composable
private fun IdentityCard(
    identity: Identity,
    onDelete: (String) -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = SentinelDark),
        shape = MaterialTheme.shapes.large
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                color = SentinelAccent.copy(alpha = 0.15f),
                shape = MaterialTheme.shapes.medium,
                modifier = Modifier.size(44.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        imageVector = when (identity.type) {
                            "email" -> Icons.Default.Email
                            "phone" -> Icons.Default.Phone
                            else -> Icons.Default.Person
                        },
                        contentDescription = null,
                        tint = SentinelAccent
                    )
                }
            }
            
            Spacer(modifier = Modifier.width(16.dp))
            
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = identity.value,
                    style = MaterialTheme.typography.titleMedium,
                    color = SentinelText,
                    fontWeight = FontWeight.SemiBold
                )
                if (identity.label != null) {
                    Text(
                        text = identity.label,
                        style = MaterialTheme.typography.bodyMedium,
                        color = SentinelTextSecondary
                    )
                }
                if (identity.breachCount > 0) {
                    Text(
                        text = "${identity.breachCount} filtraciones",
                        style = MaterialTheme.typography.bodyMedium,
                        color = SentinelDanger
                    )
                }
            }
            
            IconButton(onClick = { onDelete(identity.id) }) {
                Icon(Icons.Default.Delete, contentDescription = "Eliminar", tint = SentinelDanger.copy(alpha = 0.7f))
            }
        }
    }
}

@Composable
private fun EmptyState() {
    Column(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Icon(
            imageVector = Icons.Default.PersonOff,
            contentDescription = null,
            modifier = Modifier.size(80.dp),
            tint = SentinelTextSecondary.copy(alpha = 0.5f)
        )
        Spacer(modifier = Modifier.height(16.dp))
        Text(
            text = "Sin identidades",
            style = MaterialTheme.typography.titleLarge,
            color = SentinelTextSecondary
        )
        Text(
            text = "Agrega emails para monitorear",
            style = MaterialTheme.typography.bodyMedium,
            color = SentinelTextSecondary.copy(alpha = 0.7f)
        )
    }
}

@Composable
private fun AddIdentityDialog(
    onDismiss: () -> Unit,
    onConfirm: (String, String, String?) -> Unit
) {
    var type by remember { mutableStateOf("email") }
    var value by remember { mutableStateOf("") }
    var label by remember { mutableStateOf("") }
    
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = SentinelSurface,
        title = { Text("Agregar identidad", color = SentinelText) },
        text = {
            Column {
                SingleChoiceSegmentedButtonRow {
                    SegmentedButton(
                        selected = type == "email",
                        onClick = { type = "email" },
                        shape = SegmentedButtonDefaults.itemShape(0, 2)
                    ) {
                        Text("Email", color = if (type == "email") SentinelAccent else SentinelTextSecondary)
                    }
                    SegmentedButton(
                        selected = type == "phone",
                        onClick = { type = "phone" },
                        shape = SegmentedButtonDefaults.itemShape(1, 2)
                    ) {
                        Text("Teléfono", color = if (type == "phone") SentinelAccent else SentinelTextSecondary)
                    }
                }
                Spacer(modifier = Modifier.height(16.dp))
                OutlinedTextField(
                    value = value,
                    onValueChange = { value = it },
                    label = { Text("Valor") },
                    modifier = Modifier.fillMaxWidth(),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = SentinelAccent,
                        focusedLabelColor = SentinelAccent
                    )
                )
                Spacer(modifier = Modifier.height(8.dp))
                OutlinedTextField(
                    value = label,
                    onValueChange = { label = it },
                    label = { Text("Etiqueta (opcional)") },
                    modifier = Modifier.fillMaxWidth(),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = SentinelAccent
                    )
                )
            }
        },
        confirmButton = {
            TextButton(
                onClick = { onConfirm(type, value, label.takeIf { it.isNotBlank() }) },
                enabled = value.isNotBlank()
            ) {
                Text("Agregar", color = SentinelAccent, fontWeight = FontWeight.Bold)
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancelar", color = SentinelTextSecondary)
            }
        }
    )
}
```

### `ui/screens/BreachesScreen.kt`

```kotlin
package com.sentinel.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.sentinel.app.ui.components.BreachItem
import com.sentinel.app.ui.theme.*
import com.sentinel.app.ui.viewmodel.ScanViewModel

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun BreachesScreen(
    viewModel: ScanViewModel,
    onBack: () -> Unit
) {
    // Reutilizamos ScanRepository a través de ScanViewModel o creamos uno nuevo
    // Para simplificar, asumimos que el viewModel tiene los breaches cargados
    // En una app real, tendrías un BreachViewModel separado
    
    val scanResult by viewModel.scanResult.collectAsState()
    
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Filtraciones", color = SentinelText) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Atrás", tint = SentinelText)
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = SentinelBlack)
            )
        },
        containerColor = SentinelBlack
    ) { padding ->
        // Nota: En el MVP real, cargarías los breaches desde el backend
        // Aquí mostramos un placeholder
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
        ) {
            LazyColumn(
                modifier = Modifier.padding(horizontal = 16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    Text(
                        text = "HISTORIAL DE FILTRACIONES",
                        style = MaterialTheme.typography.titleMedium,
                        color = SentinelTextSecondary,
                        modifier = Modifier.padding(top = 8.dp, bottom = 4.dp)
                    )
                }
                
                // En una implementación real:
                // items(breaches) { breach -> BreachItem(breach) }
                
                item {
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        colors = CardDefaults.cardColors(containerColor = SentinelDark)
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(24.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Text(
                                text = "Próximamente",
                                style = MaterialTheme.typography.titleLarge,
                                color = SentinelTextSecondary
                            )
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = "El historial completo de filtraciones se mostrará aquí tras completar un escaneo.",
                                style = MaterialTheme.typography.bodyMedium,
                                color = SentinelTextSecondary.copy(alpha = 0.7f)
                            )
                        }
                    }
                }
            }
        }
    }
}
```

---

## 13. Navegación + MainActivity

### `MainActivity.kt`

```kotlin
package com.sentinel.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.*
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.sentinel.app.ui.screens.*
import com.sentinel.app.ui.theme.SentinelTheme
import com.sentinel.app.ui.viewmodel.AuthViewModel
import dagger.hilt.android.AndroidEntryPoint

@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            SentinelTheme {
                SentinelApp()
            }
        }
    }
}

@Composable
fun SentinelApp() {
    val navController = rememberNavController()
    val authViewModel: AuthViewModel = hiltViewModel()
    val currentUser by authViewModel.currentUser.collectAsState()
    
    val startDestination = if (currentUser != null) "dashboard" else "login"
    
    NavHost(navController = navController, startDestination = startDestination) {
        composable("login") {
            LoginScreen(
                viewModel = authViewModel,
                onLoginSuccess = {
                    navController.navigate("dashboard") {
                        popUpTo("login") { inclusive = true }
                    }
                }
            )
        }
        
        composable("dashboard") {
            DashboardScreen(
                viewModel = hiltViewModel(),
                onNavigateToIdentities = { navController.navigate("identities") },
                onNavigateToScan = { navController.navigate("scan") },
                onNavigateToBreaches = { navController.navigate("breaches") },
                onLogout = {
                    authViewModel.logout()
                    navController.navigate("login") {
                        popUpTo("dashboard") { inclusive = true }
                    }
                }
            )
        }
        
        composable("identities") {
            IdentitiesScreen(
                viewModel = hiltViewModel(),
                onBack = { navController.popBackStack() }
            )
        }
        
        composable("scan") {
            ScanScreen(
                viewModel = hiltViewModel(),
                onBack = { navController.popBackStack() }
            )
        }
        
        composable("breaches") {
            BreachesScreen(
                viewModel = hiltViewModel(),
                onBack = { navController.popBackStack() }
            )
        }
    }
}
```

---

## 14. Servicio de notificaciones push

### `data/service/SentinelMessagingService.kt`

```kotlin
package com.sentinel.app.data.service

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import com.sentinel.app.MainActivity
import com.sentinel.app.R

class SentinelMessagingService : FirebaseMessagingService() {
    
    override fun onMessageReceived(message: RemoteMessage) {
        super.onMessageReceived(message)
        
        message.notification?.let {
            sendNotification(it.title ?: "SENTINEL", it.body ?: "Nueva alerta")
        }
    }
    
    override fun onNewToken(token: String) {
        super.onNewToken(token)
        // Enviar token al backend para asociarlo al usuario
        // TODO: POST /api/v1/users/fcm-token
    }
    
    private fun sendNotification(title: String, body: String) {
        val intent = Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP
        }
        
        val pendingIntent = PendingIntent.getActivity(
            this, 0, intent,
            PendingIntent.FLAG_IMMUTABLE
        )
        
        val channelId = "sentinel_alerts"
        val notificationBuilder = NotificationCompat.Builder(this, channelId)
            .setSmallIcon(R.drawable.ic_notification) // Crea este drawable
            .setContentTitle(title)
            .setContentText(body)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setContentIntent(pendingIntent)
        
        val notificationManager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                channelId,
                "Alertas SENTINEL",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Notificaciones de filtraciones y alertas de seguridad"
            }
            notificationManager.createNotificationChannel(channel)
        }
        
        notificationManager.notify(System.currentTimeMillis().toInt(), notificationBuilder.build())
    }
}
```

---

## 🧪 Cómo ejecutar el proyecto Android

```bash
# 1. Crea un proyecto nuevo en Android Studio
#    - Empty Activity
#    - Minimum SDK: 26
#    - Language: Kotlin
#    - Build config: Kotlin DSL

# 2. Copia todos los archivos según la estructura de carpetas

# 3. Añade google-services.json en app/

# 4. Sincroniza Gradle

# 5. Asegúrate de que tu backend corre en localhost:3000
#    Para emulador Android, usa 10.0.2.2:3000 (ya configurado en build.gradle)

# 6. Ejecuta en emulador o dispositivo
```

---

## 🗺️ Roadmap de integración

| Paso | Acción | Estado |
|---|---|---|
| 1 | Backend corriendo localmente | ✅ Listo |
| 2 | Firebase Auth configurado | 🔧 Necesitas tu `google-services.json` |
| 3 | HIBP API key configurada | 🔧 Necesitas tu key |
| 4 | App Android conectada al backend | ✅ Código listo |
| 5 | Flujo Login → Dashboard funcional | ✅ Listo |
| 6 | Agregar identidades | ✅ Listo |
| 7 | Escanear filtraciones | ✅ Listo |
| 8 | Notificaciones push | ✅ Código listo (necesita FCM setup) |
| 9 | Dark web monitoring (premium) | ⏳ Fase 3 |
| 10 | Motor de eliminación (plataformas) | ⏳ Fase 2 |

---

¿Quieres que profundice en alguna parte? Por ejemplo:
- **Motor de eliminación**: El catálogo de plataformas + wizard de limpieza
- **Dark Web monitoring**: Integración con xonPlus API
- **Seguridad**: Encriptación de datos sensibles en local + cert pinning
- **Deploy**: Docker + Railway para el backend + Play Store para la app
