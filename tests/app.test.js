const request = require('supertest');
const app = require('../app');

describe('GET /', () => {
  it('returns a message', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Hello from CI/CD Lab!');
  });
});

describe('GET /health', () => {
  it('returns OK', async () => {
    const response = await request(app).get('/health');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('OK');
  });
});
