require('dotenv').config();
const express = require('express');
const path = require('node:path');
const cors = require('cors');
const helmet = require('helmet');
const net = require('node:net');

const { generalLimiter } = require('./middleware/rateLimit');
const authRoutes = require('./routes/auth');
const identitiesRoutes = require('./routes/identities');
const scanRoutes = require('./routes/scan');
const platformsRoutes = require('./routes/platforms');
const requestsRoutes = require('./routes/requests');
const reportsRoutes = require('./routes/reports');

const app = express();

// 1. Seguridad y Middlewares Globales (CSP estricto + CORS restringido por lista blanca)
const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

const defaultDevOrigins = ['http://localhost:3001', 'http://127.0.0.1:3001', 'http://localhost:5173'];
const allowedOrigins = configuredOrigins.length > 0
  ? configuredOrigins
  : (process.env.NODE_ENV === 'production' ? ['https://mauriciano47-pixel.github.io'] : defaultDevOrigins);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'", 'https://api.pwnedpasswords.com', 'https://api.xposedornot.com', 'https://mauriciano47-pixel.github.io'],
      frameAncestors: ["'none'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"]
    }
  }
}));
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origen no autorizado por política CORS de SENTINEL'));
  },
  credentials: true
}));
app.use(express.json());
app.use(generalLimiter);

// 2. Servir Interfaz Web Cyber-Obsidian Royal (con no-cache para actualizaciones instantáneas)
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html') || filePath.endsWith('.js') || filePath.endsWith('.css')) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    }
  }
}));

// 3. Rutas de la API REST v1
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/identities', identitiesRoutes);
app.use('/api/v1/scan', scanRoutes);
app.use('/api/v1/platforms', platformsRoutes);
app.use('/api/v1/requests', requestsRoutes);
app.use('/api/v1/reports', reportsRoutes);

// 4. Endpoint de Salud / Diagnóstico
app.get('/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'SENTINEL',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// 5. Fallback para SPA / Dashboard
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Función para verificar si un puerto está libre
function checkPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close();
      resolve(true);
    });
    server.listen(port);
  });
}

// Búsqueda inteligente del siguiente puerto libre (evita puertos ocupados)
async function findAvailablePort(startPort) {
  let port = startPort;
  while (!(await checkPortAvailable(port))) {
    console.log(`[Sentinel] Puerto ${port} ocupado, verificando ${port + 1}...`);
    port++;
  }
  return port;
}

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3001;

async function startServer() {
  const port = await findAvailablePort(DEFAULT_PORT);

  app.listen(port, '0.0.0.0', () => {
    console.log('\n======================================================');
    console.log('🛡️  SENTINEL — Guardián de Datos & Orquestador GDPR  🛡️');
    console.log('======================================================');
    console.log(`🚀 Servidor activo en:    http://localhost:${port}`);
    console.log(`🌐 Dashboard interactivo: http://localhost:${port}`);
    console.log(`🔍 Diagnóstico de salud:  http://localhost:${port}/health`);
    console.log(`⚡ Entorno:               ${process.env.NODE_ENV || 'development'}`);
    console.log('======================================================\n');
  });
}

if (require.main === module) {
  startServer().catch(err => {
    console.error('Error fatal al iniciar Sentinel:', err);
    process.exit(1);
  });
}

module.exports = { app, startServer };

