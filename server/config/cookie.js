const config = require('./env');

const isProd = config.nodeEnv === 'production';

module.exports = {
  refreshTokenCookie: {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/api/v1/auth',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  },
};
