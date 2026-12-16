import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/env.js';
import apiRoutes from './routes/apiRoutes.js';
import {
  getApiRobotsTxt,
  getApiLlmsTxt,
  getApiSitemapXml,
  getApiRoot,
  getMcpServerCard,
  handleMcpJsonRpc
} from './controllers/publicDocsController.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import { generalApiLimiter } from './middleware/rateLimiters.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Trust reverse proxy (Hostinger CloudLinux / Nginx reverse proxy)
app.set('trust proxy', 1);

// Security Headers with Helmet
app.use(
  helmet({
    contentSecurityPolicy: false, // Allows flexible API & asset delivery across domains
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
  })
);

// Production CORS configuration supporting lotustubes.com, api.lotustubes.com, and local dev
const devOrigins = config.isProduction
  ? []
  : [
      'http://localhost:5174',
      'http://127.0.0.1:5174',
      'http://localhost:1109',
      'http://127.0.0.1:1109',
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:5000',
      'http://127.0.0.1:5000'
    ];

const rawOrigins = [
  'https://lotustubes.com',
  'https://www.lotustubes.com',
  'https://api.lotustubes.com',
  ...devOrigins,
  config.vercelApi,
  config.renderApi,
  ...(typeof config.clientUrl === 'string' ? config.clientUrl.split(',') : [])
];

const normalizedAllowedOrigins = rawOrigins
  .filter(Boolean)
  .map((o) => o.trim().replace(/\/+$/, ''));

const isOriginPermitted = (origin) => {
  if (!origin) return true; // mobile apps, server-to-server, curl, same-origin
  const cleanOrigin = origin.trim().replace(/\/+$/, '');

  if (normalizedAllowedOrigins.some((o) => o !== '*' && cleanOrigin === o)) {
    return true;
  }
  // Production domain pattern match (lotustubes.com, www.lotustubes.com, api.lotustubes.com)
  if (/^https:\/\/(www\.|api\.)?lotustubes\.com$/.test(cleanOrigin)) {
    return true;
  }
  return false;
};

const corsOptions = {
  origin: (origin, callback) => {
    if (isOriginPermitted(origin)) {
      return callback(null, true);
    }
    if (config.nodeEnv === 'development') {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'cf-turnstile-token', 'X-Requested-With', 'Accept', 'Origin'],
  exposedHeaders: ['Content-Range', 'X-Content-Range'],
  maxAge: 86400
};

app.use(cors(corsOptions));

// Explicit preflight handler across all routes using the same origin-checked policy
app.options('*', cors(corsOptions));

// Request body size limits with rawBody capture for Resend webhook Svix cryptographic verification
app.use(
  express.json({
    limit: '2mb',
    verify: (req, res, buf) => {
      req.rawBody = buf;
    }
  })
);
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// Defense-in-depth: strip MongoDB operator keys ($ / .) from request inputs
const sanitizeMongoOperators = (obj) => {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i += 1) {
      sanitizeMongoOperators(obj[i]);
    }
    return obj;
  }
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.')) {
      delete obj[key];
    } else if (obj[key] && typeof obj[key] === 'object') {
      sanitizeMongoOperators(obj[key]);
    }
  }
  return obj;
};

app.use((req, res, next) => {
  if (req.body) sanitizeMongoOperators(req.body);
  if (req.query) sanitizeMongoOperators(req.query);
  if (req.params) sanitizeMongoOperators(req.params);
  next();
});

// Concise HTTP request logging (never logs Authorization headers, cookies, or request bodies)
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const durationMs = Date.now() - start;
    if (req.path !== '/api/health' || res.statusCode >= 400) {
      console.log(`[HTTP] ${req.method} ${req.originalUrl} ${res.statusCode} ${durationMs}ms`);
    }
  });
  next();
});

// API-specific AI discovery & public documentation endpoints (mounted before static fallbacks)
app.get('/', getApiRoot);
app.get('/robots.txt', getApiRobotsTxt);
app.get('/llms.txt', getApiLlmsTxt);
app.get('/sitemap.xml', getApiSitemapXml);
app.get('/.well-known/mcp/server-card.json', getMcpServerCard);
app.post('/mcp', generalApiLimiter, handleMcpJsonRpc);

// Static Files (serving sample quotation PDF, product catalogues, and static assets)
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../../client/public'), { index: false }));
app.use('/catalogues/individual', express.static(path.join(__dirname, '../../client/catalogue/catalogues-print/individual/pdf'), { maxAge: '1d' }));
app.use('/catalogues/master', express.static(path.join(__dirname, '../../client/catalogue/catalogues-print/master'), { maxAge: '1d' }));

// Prevent search engine indexation of private / operational API routes
app.use('/api', (req, res, next) => {
  const publicApiPrefixes = ['/health', '/products', '/catalogues'];
  const isPublicApi = publicApiPrefixes.some((prefix) => req.path === prefix || req.path.startsWith(`${prefix}/`));
  if (!isPublicApi) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  next();
});

// Apply general API rate limiting to all /api routes
app.use('/api', generalApiLimiter);

// Mount API Routes
app.use('/api', apiRoutes);

// 404 Not Found Handler
app.use(notFoundHandler);

// Centralized Error Handler
app.use(errorHandler);

export default app;
