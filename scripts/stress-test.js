import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 5 },   // normal baseline
    { duration: '10s', target: 100 }, // sudden traffic spike
    { duration: '30s', target: 100 }, // hold spike
    { duration: '10s', target: 5 },   // rapid drop back to baseline
    { duration: '10s', target: 0 },   // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // allow slightly higher latency during spike
    http_req_failed: ['rate<0.05'],    // error rate must stay under 5%
  },
};

export default function () {
  const res = http.get('https://jsonplaceholder.typicode.com/users');
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(1);
}
