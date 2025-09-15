import { test } from '../../ui/base-models/base-test';
import { loginData } from '../../ui/data/login/LoginData';

test('databox report', async ({ databoxPage }) => {
  test.setTimeout(27000000);

  databoxPage.setData(loginData);
  await databoxPage.navigateToDashboards();
  await databoxPage.getAllDashboards();
  await databoxPage.analyseDashboards();
  await databoxPage.generateReport();
});
