import { describe, it, expect, beforeAll } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const request = require('supertest');
const app = require('../app');
const { createSessionClient } = require('./helpers/session');

const STUDENT1_EMAIL = 'student1@test.local';
const STUDENT2_EMAIL = 'student2@test.local';
const TEST_PASSWORD = 'TestPass123!';

describe('School Feedback routes (auth, CSRF, validation, isolation)', () => {
  let user1Client;
  let user2Client;

  beforeAll(async () => {
    user1Client = createSessionClient(app);
    user2Client = createSessionClient(app);

    const res1 = await user1Client.login(STUDENT1_EMAIL, TEST_PASSWORD, {
      loginPath: '/auth/login',
    });
    const res2 = await user2Client.login(STUDENT2_EMAIL, TEST_PASSWORD, {
      loginPath: '/auth/login',
    });

    expect([200, 302]).toContain(res1.status);
    expect([200, 302]).toContain(res2.status);
  });

  it('GET /health returns 200 ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('blocks unauthenticated access to protected routes', async () => {
    const res = await request(app).get('/dashboard');
    expect([302, 401]).toContain(res.status);
    if (res.status === 302) {
      expect(res.headers.location).toContain('/auth/login');
    }
  });

  it('rejects POST requests missing a valid CSRF token', async () => {
    const res = await user1Client.agent
      .post('/feedback/new')
      .type('form')
      .send({
        category: 'Campus Facilities',
        title: 'Missing CSRF ticket',
        location: 'Library',
        description: 'Should be rejected by CSRF middleware.',
      });

    expect([403, 419]).toContain(res.status);
  });

  it('returns validation error when submitted feedback fails validation', async () => {
    const formRes = await user1Client.refreshCsrf('/feedback/new');
    expect([200, 302]).toContain(formRes.res.status);

    const res = await user1Client.postForm('/feedback/new', {
      category: 'Invalid',
      title: 'no',
      location: 'Main Hall',
      description: 'short',
    });

    expect([400, 422]).toContain(res.status);
  });

  it('allows owner (user 1) to view seeded ticket 7', async () => {
    const res = await user1Client.get('/feedback/details/7');
    expect(res.status).toBe(200);
    expect(res.text).toContain('TCK-TEST-0007');
  });

  it('prevents another account (user 2) from accessing or mutating ticket 7', async () => {
    const viewRes = await user2Client.get('/feedback/details/7');
    expect([302, 403, 404]).toContain(viewRes.status);
    if (viewRes.status === 302) {
      expect(viewRes.headers.location).not.toContain('/feedback/details/7');
    }

    await user2Client.refreshCsrf('/feedback/details/7');
    const deleteRes = await user2Client.delete('/feedback/details/7');
    expect([302, 403, 404, 405]).toContain(deleteRes.status);

    // Re-verify ticket 7 remains readable by its owner (user 1)
    const verifyRes = await user1Client.get('/feedback/details/7');
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.text).toContain('TCK-TEST-0007');
  });
});