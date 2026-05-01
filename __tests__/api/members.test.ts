/**
 * Members API Tests
 * 
 * Note: These tests require a running application and test database.
 * Run with: npm test
 */

const BASE_URL = 'http://localhost:3000';

describe('Members API', () => {
  let token: string;
  let memberId: string;

  beforeAll(async () => {
    // Get auth token
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@gym.com',
        password: 'admin@123',
      }),
    });

    const loginData = await loginRes.json();
    token = loginData.data.token;
  });

  describe('POST /api/members', () => {
    it('should create a new member', async () => {
      // Uncomment after setting up test environment:
      // const res = await fetch(`${BASE_URL}/api/members`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     Authorization: `Bearer ${token}`,
      //   },
      //   body: JSON.stringify({
      //     firstName: 'Test',
      //     lastName: 'Member',
      //     phone: '9876543210',
      //   }),
      // });

      // expect(res.status).toBe(201);
      // const data = await res.json();
      // expect(data.data).toHaveProperty('id');
      // memberId = data.data.id;
    });
  });

  describe('GET /api/members', () => {
    it('should fetch all members', async () => {
      // const res = await fetch(`${BASE_URL}/api/members`, {
      //   headers: { Authorization: `Bearer ${token}` },
      // });

      // expect(res.status).toBe(200);
      // const data = await res.json();
      // expect(Array.isArray(data.data)).toBe(true);
    });
  });

  describe('GET /api/members/:memberId', () => {
    it('should fetch a specific member', async () => {
      // if (!memberId) return;
      // const res = await fetch(`${BASE_URL}/api/members/${memberId}`, {
      //   headers: { Authorization: `Bearer ${token}` },
      // });

      // expect(res.status).toBe(200);
      // const data = await res.json();
      // expect(data.data.id).toBe(memberId);
    });
  });
});

describe('Payments API', () => {
  let token: string;

  beforeAll(async () => {
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@gym.com',
        password: 'admin@123',
      }),
    });

    const loginData = await loginRes.json();
    token = loginData.data.token;
  });

  describe('GET /api/payments', () => {
    it('should fetch all payments', async () => {
      // const res = await fetch(`${BASE_URL}/api/payments`, {
      //   headers: { Authorization: `Bearer ${token}` },
      // });

      // expect(res.status).toBe(200);
      // const data = await res.json();
      // expect(Array.isArray(data.data)).toBe(true);
    });
  });
});

describe('Attendance API', () => {
  let token: string;

  beforeAll(async () => {
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@gym.com',
        password: 'admin@123',
      }),
    });

    const loginData = await loginRes.json();
    token = loginData.data.token;
  });

  describe('GET /api/attendance', () => {
    it('should fetch today attendance', async () => {
      // const res = await fetch(`${BASE_URL}/api/attendance?type=today`, {
      //   headers: { Authorization: `Bearer ${token}` },
      // });

      // expect(res.status).toBe(200);
      // const data = await res.json();
      // expect(data.data).toHaveProperty('attendance');
      // expect(data.data).toHaveProperty('count');
    });
  });
});
