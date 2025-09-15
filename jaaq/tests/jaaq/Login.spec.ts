import { test } from '../../ui/base-models/base-test';
import { LoginEntry } from '../../ui/enums/LoginEnums';
import { loginData } from '../../ui/data/login/LoginData';

test('Login_using_SSO_Microsoft_website_without_organization', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.SSOMICROSOFT, LoginEntry.LOCAL);
});

test('Login_using_SSO_Okta_website_without_organization', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.SSO_OKTA, LoginEntry.LOCAL);
});

test('Login_using_SSO_Microsoft_website_with_organization_root_url', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.SSOMICROSOFT, LoginEntry.ROOT);
});

test('Login_using_SSO_Okta_website_with_organization_root_url', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.SSO_OKTA, LoginEntry.ROOT);
});

test('Login_using_SSO_Microsoft_website_with_organization_organization_url', async ({
  loginPage
}) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.SSOMICROSOFT, LoginEntry.ORGANIZATION);
});

test('Login_using_SSO_Okta_website_with_organization_organization_url', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.SSO_OKTA, LoginEntry.ORGANIZATION);
});

test('Login_local_website_with_organization_root_url', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.WITH_ORGANIZATION, LoginEntry.ROOT);
});

test('Login_local_website_with_organization_organization_url', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.WITH_ORGANIZATION, LoginEntry.ORGANIZATION);
});

test('Login_local_website_without_organization', async ({ loginPage }) => {
  loginPage.setData(loginData);
  await loginPage.login(LoginEntry.WITHOUT_ORGANIZATION, LoginEntry.LOCAL);
});
