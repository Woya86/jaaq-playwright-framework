import { Page } from 'playwright';
import { slowScrollToBottom } from '../../utils/elements/slow-scroll-to-bottom';
import { DataBoxLocators } from './data-box-locators';
import fs from 'fs';
import path from 'path';
import { BasePage } from '../../base-models/base-page';
import { ILoginData } from '../../types/data';
import logger from '../../../logger';

export class DataBoxPage extends BasePage<DataBoxLocators, ILoginData> {
  constructor(page: Page) {
    super(page, DataBoxLocators);
  }

  async navigateToDashboards(): Promise<void> {
    await this.page.goto('https://app.databox.com/');
    await this.fillElement(this.locators.emailField, this.data.adminUserName);
    await this.fillElement(this.locators.passwordField, this.data.adminPassword);
    await this.clickElement(this.locators.signInButton);
    if (await this.locators.iframePopup.isVisible({ timeout: 10000 })) {
      await this.clickElement(this.locators.iframePopup);
    }
    if (await this.locators.closePopUp.isVisible({ timeout: 10000 })) {
      await this.clickElement(this.locators.closePopUp);
    }
    await this.page.waitForTimeout(5000)
    await this.hoverOverElement(this.locators.dashboardTabButton);
    await this.clickElement(this.locators.dashboardTabButton);
    await this.page.waitForTimeout(5000);
  }

  async getAllDashboards(): Promise<void> {
    logger.info('Getting all dashboards...');
    await slowScrollToBottom(this.page, 100, 200);
    this.locators.allDashboardCards = await this.page.$$(
      'li.card.card--preview.card--board.flex-item.filter-sort-item'
    );
    for (const card of this.locators.allDashboardCards) {
      const tagElement = await card.$('.tag .name');
      const tagText = tagElement ? await tagElement.innerText() : '';
      if (!tagText.includes('Internal')) {
        this.locators.dasboardCards.push(card);
      }
    }
    logger.info('Dashboards found: ' + this.locators.allDashboardCards.length);
    logger.info(
      'Dashboards skiped: ' +
        (this.locators.allDashboardCards.length - this.locators.dasboardCards.length)
    );
    logger.info('Dashboards for Analysis: ' + this.locators.dasboardCards.length);
  }

  async analyseDashboards(): Promise<void> {
    logger.info('Analysing dashboards...');

    for (const dashboard of this.locators.dasboardCards) {
      const dashboardIndex = this.locators.dasboardCards.indexOf(dashboard);
      logger.info('Checking dashboard: ' + dashboardIndex);
      await dashboard.scrollIntoViewIfNeeded();

      while (!(await this.locators.viewDashboard.isVisible())) {
        await dashboard.hover();
        await this.page.waitForTimeout(500);
      }
      await dashboard.scrollIntoViewIfNeeded();
      await dashboard.hover();
      await this.clickElement(this.locators.viewDashboard);
      await this.page.waitForTimeout(4000);

      const title = await this.locators.dashboardTitle.innerText();
      const hasMissingData = await this.locators.errorMessageDisplay
        .first()
        .isVisible({ timeout: 10000 });
      const hasErrorIndicator = await this.locators.errorIndicator
        .first()
        .isVisible({ timeout: 10000 });

      if (hasMissingData && hasErrorIndicator) {
        this.locators.dashboardsWithMissingDataAndErrors.push(title);
        logger.info(`Dashboard "${title}" has both missing data and error messages.`);
      } else if (hasMissingData) {
        this.locators.dashboardsWithMissingData.push(title);
        logger.info(`Dashboard "${title}" is missing data.`);
      } else if (hasErrorIndicator) {
        this.locators.dashboardsWithErrors.push(title);
        logger.info(`Dashboard "${title}" has error messages.`);
      } else {
        this.locators.dashboardsWithData.push(title);
      }

      await this.clickElement(this.locators.closePopUp);
    }

    logger.info('Dashboards with missing data: ', this.locators.dashboardsWithMissingData);
    logger.info('Dashboards with errors: ', this.locators.dashboardsWithErrors);
    logger.info(
      'Dashboards with missing data and errors: ',
      this.locators.dashboardsWithMissingDataAndErrors
    );
  }

  async generateReport(): Promise<void> {
    const reportDir = path.join(__dirname, '../../../reports');
    const reportFilePath = path.join(reportDir, 'dashboard_report.txt');

    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const reportLines = [
      `Overall number of dashboards checked: ${this.locators.dasboardCards.length}`,
      `Number of dashboards with all data: ${this.locators.dashboardsWithData.length}`,
      `Number of dashboards with missing data: ${this.locators.dashboardsWithMissingData.length}`,
      `Number of dashboards with error messages: ${this.locators.dashboardsWithErrors.length}`,
      `Number of dashboards with both missing data and error messages: ${this.locators.dashboardsWithMissingDataAndErrors.length}`,
      '',
      'Dashboards with missing data:'
    ];

    for (const title of this.locators.dashboardsWithMissingData) {
      reportLines.push(`${title}`);
    }

    reportLines.push('', 'Dashboards with error messages:');
    for (const title of this.locators.dashboardsWithErrors) {
      reportLines.push(`${title}`);
    }

    reportLines.push('', 'Dashboards with both missing data and error messages:');
    for (const title of this.locators.dashboardsWithMissingDataAndErrors) {
      reportLines.push(`${title}`);
    }

    fs.writeFileSync(reportFilePath, reportLines.join('\n'), 'utf8');
    logger.info(`Report generated at ${reportFilePath}`);
  }
}
