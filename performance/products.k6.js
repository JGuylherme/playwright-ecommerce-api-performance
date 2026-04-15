import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export const options = {
  scenarios: {
    ramp_load: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '5s', target: 10 },
        { duration: '10s', target: 20 },
        { duration: '5s', target: 0 },
      ],
    },
  },

  thresholds: {
    http_req_duration: ['p(95)<300'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const baseUrl = 'https://dummyjson.com';

  const res = http.get(`${baseUrl}/products`);

  check(res, {
    'status 200': (r) => r.status === 200,
    'fast response (<300ms)': (r) => r.timings.duration < 300,
  });

  sleep(1);
}