const request = require('supertest');
const app = require('../index'); // We need to export app from index.js
const sequelize = require('../config');

describe('API Tests', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  let userId;

  test('Register User', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'testuser', password: 'password123' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('userId');
    userId = res.body.userId;
  });

  test('Login User', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'testuser', password: 'password123' });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('userId');
  });

  test('Get User Profile', async () => {
    const res = await request(app).get(`/api/user/${userId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body.username).toEqual('testuser');
    expect(res.body.currency).toEqual(0);
  });

  test('Add Reward', async () => {
    const res = await request(app)
      .post(`/api/user/${userId}/reward`)
      .send({ currency: 50, xp: 10 });

    expect(res.statusCode).toEqual(200);
    expect(res.body.currency).toEqual(50);
  });
});
