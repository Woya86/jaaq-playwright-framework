import { Page } from '@playwright/test';
import {
  injectAccessibilityTools,
  runAccessibilityCheck,
  generateAccessibilityTextReport,
  saveAccessibilityReport,
  generateAccessibilityHtmlReport,
  saveHtmlAccessibilityReport
} from './axe';
import { consolidateReportsAndSend } from './send-report';

export async function accessibilityService(page: Page, testName: string) {
  await injectAccessibilityTools(page);

  const { url, title, violations } = await runAccessibilityCheck(page);

  const textReport = generateAccessibilityTextReport(url, title, violations);
  const textFilePath = saveAccessibilityReport(textReport, testName);

  // const htmlReport = generateAccessibilityHtmlReport(url, title, violations);
  // const htmlFilePath = saveHtmlAccessibilityReport(htmlReport, testName);

  console.log(`Accessibility report saved for test: ${testName}`);
  console.log(`Text Report: ${textFilePath}`);
  // console.log(`HTML Report: ${htmlFilePath}`);
}

export async function finalizeAccessibilityReports() {
  const reportDir = './accessibility-report';

  await consolidateReportsAndSend(reportDir);
}
