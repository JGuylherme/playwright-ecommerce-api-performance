import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export const options = {
  scenarios: {
    cart_load: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '5s', target: 10 },
        { duration: '10s', target: 25 },
        { duration: '5s', target: 0 },
      ],
    },
  },

  thresholds: {
    http_req_duration: ['p(95)<400'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const url = 'https://dummyjson.com/carts/add';

  const payload = JSON.stringify({
    userId: 1,
    products: [
      { id: 1, quantity: 1 },
    ],
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(url, payload, params);

  check(res, {
    'cart created': (r) => r.status === 201,
    'has products': (r) => r.json('products.length') > 0,
  });

  sleep(1);
}
