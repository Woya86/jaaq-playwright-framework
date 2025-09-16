import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  stages: [
    { duration: '10s', target: 5 },   
    { duration: '20s', target: 10 },  
    { duration: '30s', target: 20 },  
    { duration: '20s', target: 5 },   
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], 
    http_req_failed: ['rate<0.05'],   
  },
};

const data = JSON.parse(open('./test-data.json'));

export default function () {
  const conversationId = data.organizationOrg.conversationId;  
  const url = `https://conversation-api.stage.jaaq.io/api/Externals/conversations/${conversationId}`;
  const headers = {
    'Authorization': `Bearer ${data.organizationOrg.apiKey}`,
  };

  const res = http.get(url, { headers });

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
    'unexpected rate-limit (429)': (r) => !(r.status === 429),
    'unexpected server error (5xx)': (r) => !(r.status >= 500 && r.status < 600),
  });

  if (res.status === 429 || (res.status >= 500 && res.status < 600)) {
    console.error(`Unexpected status detected! Status: ${res.status}, Body: ${res.body}`);
  }

  sleep(1); 
}

export function handleSummary(data) {
  return {
    'k6/report-get-by-id.html': htmlReport(data, { title: 'K6 Load Test Report Get By Id' }),
  };
}