import request from 'supertest';
import app from '../app';

describe('GET /health', () => {
  it('should return application health status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: 'Server is healthy',
      data: null,
    });
  });
});