import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export const options = {
  scenarios: {
    user_journey: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '10s', target: 20 },
        { duration: '10s', target: 50 },
        { duration: '10s', target: 80 },
        { duration: '10s', target: 0 },
      ],
    },
  },

  thresholds: {
    http_req_failed: ['rate<0.01'],

    http_req_duration: ['p(95)<500'],

    'http_req_duration{endpoint:login}': ['p(95)<500'],
    'http_req_duration{endpoint:products}': ['p(95)<300'],
    'http_req_duration{endpoint:cart}': ['p(95)<400'],
  },
};

export default function () {
  const baseUrl = 'https://dummyjson.com';

  const loginRes = http.post(
    `${baseUrl}/auth/login`,
    JSON.stringify({
      username: 'emilys',
      password: 'emilyspass',
    }),
    {
      headers: { 'Content-Type': 'application/json' },
      tags: { endpoint: 'login' },
    }
  );

  let token = null;

  if (loginRes.status === 200) {
    const body = loginRes.json();
    token = body?.accessToken;
  }

  check(loginRes, {
    'login status ok': (r) => r.status === 200,
    'login fast': (r) => r.timings.duration < 500,
  });

  const randomId = Math.floor(Math.random() * 100) + 1;

  const productRes = http.get(
    `${baseUrl}/products/${randomId}`,
    {
      tags: { endpoint: 'products' },
    }
  );

  check(productRes, {
    'product status ok': (r) => r.status === 200,
    'product fast': (r) => r.timings.duration < 300,
  });

  const cartRes = http.post(
    `${baseUrl}/carts/add`,
    JSON.stringify({
      userId: 1,
      products: [
        {
          id: randomId,
          quantity: Math.floor(Math.random() * 5) + 1,
        },
      ],
    }),
    {
      headers: { 'Content-Type': 'application/json' },
      tags: { endpoint: 'cart' },
    }
  );

  check(cartRes, {
    'cart request sent': (r) => r.status === 201 || r.status === 200,
    'cart fast': (r) => r.timings.duration < 400,
  });

  sleep(1);
}

export function handleSummary(data) {
  return {
    './test-results/performance/summary.html': htmlReport(data),
    stdout: JSON.stringify(data, null, 2),
  };
}