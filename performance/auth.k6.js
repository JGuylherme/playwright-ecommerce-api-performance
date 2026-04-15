import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export const options = {
  scenarios: {
    login_spike: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '5s', target: 5 },
        { duration: '10s', target: 15 },
        { duration: '5s', target: 0 },
      ],
    },
  },

  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const url = 'https://dummyjson.com/auth/login';

  const payload = JSON.stringify({
    username: 'emilys',
    password: 'emilyspass',
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);

  check(res, {
    'login success': (r) => r.status === 200,
    'token returned': (r) => r.json('accessToken') !== undefined,
  });

  sleep(1);
}
