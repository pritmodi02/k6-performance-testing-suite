import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export const options = {
  stages: [
    { duration: '15s', target: 10 }, // ramp up to 10 VUs
    { duration: '30s', target: 10 }, // hold steady at 10 VUs
    { duration: '15s', target: 0 },  // ramp down to 0
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests must finish under 500ms
    http_req_failed: ['rate<0.01'],   // error rate must stay under 1%
  },
};

export default function () {
  const res = http.get('https://jsonplaceholder.typicode.com/users');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1); // simulate user think time
}

export function handleSummary(data) {
  return {
    'summary.html': htmlReport(data),
  };
}
