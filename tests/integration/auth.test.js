/**
 * Integration test for the auth flow, using mongodb-memory-server so it runs
 * without a real MongoDB instance. Install the dev dependency first:
 *   npm install --save-dev mongodb-memory-server
 */
const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;
let app;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri();
  process.env.JWT_ACCESS_SECRET = 'test_access_secret';
  process.env.JWT_REFRESH_SECRET = 'test_refresh_secret';
  process.env.COOKIE_SECRET = 'test_cookie_secret';

  await mongoose.connect(process.env.MONGODB_URI);
  // Require app AFTER env vars are set so config picks them up.
  app = require('../../server/app');
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

describe('POST /api/v1/auth/register + /login', () => {
  const payload = {
    name: 'Test Donor',
    email: 'donor@example.com',
    password: 'SecurePass123',
    phone: '9876543210',
    userType: 'DONOR',
  };

  test('registers a new user and returns an access token', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.user.email).toBe(payload.email);
    expect(res.body.data.user.password).toBeUndefined();
  });

  test('rejects duplicate registration with the same email', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(payload);
    expect(res.status).toBe(409);
  });

  test('logs in with correct credentials', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: payload.email, password: payload.password });
    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeDefined();
  });

  test('rejects login with wrong password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: payload.email, password: 'WrongPassword1' });
    expect(res.status).toBe(401);
  });

  test('GET /me requires a valid access token', async () => {
    const noAuth = await request(app).get('/api/v1/auth/me');
    expect(noAuth.status).toBe(401);

    const login = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: payload.email, password: payload.password });
    const token = login.body.data.accessToken;

    const authed = await request(app).get('/api/v1/auth/me').set('Authorization', `Bearer ${token}`);
    expect(authed.status).toBe(200);
    expect(authed.body.data.user.email).toBe(payload.email);
  });
});
