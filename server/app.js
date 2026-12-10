const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const corsOptions = require('./config/cors');
const config = require('./config/env');
const { apiLimiter } = require('./middleware/rateLimitMiddleware');
const sanitizeMiddleware = require('./middleware/sanitizeMiddleware');
const { notFoundMiddleware, errorMiddleware } = require('./middleware/errorMiddleware');
const routes = require('./routes');

const app = express();

// --- Security & platform middleware, in the order described in
// docs/security/SECURITY_DESIGN.md: Helmet -> CORS -> Rate limit -> Body
// parsing/validation -> Auth -> Role/Permission -> Controller -> Service.
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(config.cookieSecret));
app.use(sanitizeMiddleware);
app.use(`/api/${config.apiVersion}`, apiLimiter, routes);

app.get('/', (req, res) => {
  res.json({ success: true, message: 'MediSync Care API', version: config.apiVersion });
});

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
