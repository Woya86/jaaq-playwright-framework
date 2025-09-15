import { test } from '../../ui/base-models/base-test';
import { multyTenancyData } from '../../ui/data/multi-tenancy-app/multi-tenancy-data';

test('accessibility_test', async ({ loginPageApp }) => {
  loginPageApp.setData(multyTenancyData);
  await loginPageApp.navigateToPage();
});

test('accessiblity_test2', async ({ loginPageApp }) => {
  loginPageApp.setData(multyTenancyData);
  await loginPageApp.login(multyTenancyData.adminUserName, multyTenancyData.adminPassword);
});
