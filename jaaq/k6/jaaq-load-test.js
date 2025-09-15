import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

export const options = {
  stages: [
    { duration: '10s', target: 0 },
    { duration: '20s', target: 15 },
    { duration: '30s', target: 25 },
    { duration: '30s', target: 50 },
    { duration: '30s', target: 100 },
    { duration: '40s', target: 200 },
    { duration: '30s', target: 100 },
    { duration: '30s', target: 50 },
    { duration: '30s', target: 25 },
    { duration: '20s', target: 15 },
    { duration: '10s', target: 0 }
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000', 'p(99)<3000'],
    http_req_failed: ['rate<0.01']
  }
};

export default function () {
  const pages = ['/home', '/creator/24874', '/creator/24871', '/search?searchId=stress'];
  for (const page of pages) {
    const res = http.get('https://stage-website.stage.jaaq.org/' + page);
    check(res, {
      'status is 200': (r) => r.status === 200,
      'response time < 2s': (r) => r.timings.duration < 2000,
      'unexpected rate-limit (429)': (r) => !(r.status === 429),
      'unexpected client error (4xx)': (r) => !(r.status >= 400 && r.status < 500),
      'unexpected server error (5xx)': (r) => !(r.status >= 500 && r.status < 600)
    });
    sleep(1);
  }
}

export function handleSummary(data) {
  return {
    'k6/report-jaaq-load-test.html': htmlReport(data, { title: 'K6 Load Test Report JAAQ' })
  };
}
