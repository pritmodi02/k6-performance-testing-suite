import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 10 }, // baseline load
    { duration: '30s', target: 20 }, // above normal load
    { duration: '30s', target: 30 }, // peak stress load
    { duration: '20s', target: 0 },  // recovery ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.05'],
  },
};

export default function () {
  const res = http.get('https://jsonplaceholder.typicode.com/posts');

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}
