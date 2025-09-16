import { Page } from '@playwright/test';
import { injectAxe, getViolations } from 'axe-playwright';
import fs from 'fs';
import axios from 'axios';
import path from 'path';

export async function injectAccessibilityTools(page: Page): Promise<void> {
  await injectAxe(page);
}

export async function runAccessibilityCheck(page: Page) {
  const url = await page.url();
  const title = await page.title();

  const violations = await getViolations(page, {
    detailedReport: true,
    detailedReportOptions: {
      html: true
    }
  });

  return { url, title, violations };
}

export function logAccessibilityViolations(violations: any[]): void {
  if (violations.length > 0) {
    console.log(`Found ${violations.length} accessibility violations:`);
    violations.forEach((violation) => {
      console.log('Violation ID:', violation.id);
      console.log('Impact Level:', violation.impact);
      console.log('Description:', violation.description);
      console.log('Help URL:', violation.helpUrl);

      violation.nodes.forEach((node: { html: any; failureSummary: any; target: any }) => {
        console.log('Offending HTML Element:', node.html);
        console.log('Fix Recommendation:', node.failureSummary);
        console.log('Element Target:', node.target);
      });
      console.log('--------------------------------------------------');
    });
  } else {
    console.log('No accessibility violations found.');
  }
}

export function generateAccessibilityTextReport(url: string, title: string, violations: any[]): string {
  let textReport = `Accessibility Violations Report\n`;
  textReport += `Tested Page: ${title}\n`;
  textReport += `URL: ${url}\n`;
  textReport += `Total Violations: ${violations.length}\n\n`;

  violations.forEach((violation, index) => {
    textReport += `Violation ${index + 1}: ${violation.id}\n`;
    textReport += `Impact Level: ${violation.impact}\n`;
    textReport += `Description: ${violation.description}\n`;
    textReport += `Help URL: ${violation.helpUrl}\n`;
    textReport += `Affected Nodes:\n`;

    violation.nodes.forEach((node: { html: string; failureSummary: string; target: string[] }) => {
      textReport += `  - HTML Element: ${node.html || 'N/A'}\n`;
      textReport += `  - Fix Recommendation: ${node.failureSummary || 'N/A'}\n`;
      textReport += `  - Element Target: ${node.target.join(', ') || 'N/A'}\n`;
    });

    textReport += `--------------------------------------------------\n`;
  });

  return textReport;
}


export function saveAccessibilityReport(report: string, testName: string): string {
  const reportDir = './accessibility-report';
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir);
  }

  const filePath = path.join(reportDir, `${testName}.txt`);
  fs.writeFileSync(filePath, report);
  return filePath;
}

export async function sendFileLinkToGoogleChat(fileUrl: string, webhookUrl: string): Promise<void> {
  const message = `Accessibility Report is available for download: ${fileUrl}`;

  await axios.post(webhookUrl, {
    text: message
  });

  console.log('Report link sent to Google Chat successfully.');
}

export function generateAccessibilityHtmlReport(url: string, title: string, violations: any[]): string {
  const htmlReport = `
    <html>
      <head>
        <title>Accessibility Violations Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          h1 { color: #333; }
          .violation { margin-bottom: 20px; padding: 10px; border: 1px solid #ccc; border-radius: 5px; }
          .violation-id { font-weight: bold; color: #d9534f; }
          .impact-level { font-weight: bold; color: #f0ad4e; }
          .description { font-weight: bold; color: #5bc0de; }
          .help-url { color: #0275d8; text-decoration: none; }
        </style>
      </head>
      <body>
        <h1>Accessibility Violations Report</h1>
        <p><strong>Tested Page:</strong> ${title}</p>
        <p><strong>URL:</strong> <a href="${url}" target="_blank">${url}</a></p>
        <p>Total Violations: ${violations.length}</p>
        ${violations
          .map(
            (violation, index) => `
              <div class="violation">
                <p><span class="violation-id">Violation ${index + 1}: ${violation.id}</span></p>
                <p><span class="impact-level">Impact Level:</span> ${violation.impact}</p>
                <p><span class="description">Description:</span> ${violation.description}</p>
                <p><span class="help-url">Help URL:</span> <a href="${violation.helpUrl}" target="_blank">${violation.helpUrl}</a></p>
                <p><strong>Affected Nodes:</strong></p>
                <ul>
                  ${violation.nodes
                    .map(
                      (node: { html: string; failureSummary: string; target: string[] }) => `
                        <li>
                          <p><strong>HTML Element:</strong> ${node.html || 'N/A'}</p>
                          <p><strong>Fix Recommendation:</strong> ${node.failureSummary || 'N/A'}</p>
                          <p><strong>Element Target:</strong> ${node.target.join(', ') || 'N/A'}</p>
                        </li>
                      `
                    )
                    .join('')}
                </ul>
              </div>
            `
          )
          .join('')}
      </body>
    </html>
  `;

  return htmlReport;
}


export function saveHtmlAccessibilityReport(report: string, testName: string): string {
  const reportDir = './accessibility-report';
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir);
  }

  const filePath = path.join(reportDir, `${testName}.html`);
  fs.writeFileSync(filePath, report);
  return filePath;
}
