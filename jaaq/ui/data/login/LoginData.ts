import dotenv from 'dotenv';

dotenv.config();

export const loginData = {
  adminPassword: process.env.adminPassword ?? '',
  adminUserName: process.env.adminUserName ?? '',
  organizationId: process.env.organizationId ?? '',
  ssoMicrosoftPassword: process.env.ssoMicrosoftPassword ?? '',
  ssoMicrosoftUserName: process.env.ssoMicrosoftUserName ?? '',
  ssoOktaPassword: process.env.ssoOktaPassword ?? '',
  ssoOktaUserName: process.env.ssoOktaUserName ?? '',
  withOrganizationOrganizationURL: process.env.withOrganizationOrganizationURL ?? '',
  withOrganizationPassword: process.env.withOrganizationPassword ?? '',
  withOrganizationRootURL: process.env.withOrganizationRootURL ?? '',
  withOrganizationUserName: process.env.withOrganizationUserName ?? '',
  withoutOrganizationPassword: process.env.withoutOrganizationPassword ?? '',
  withoutOrganizationURL: process.env.withoutOrganizationURL ?? '',
  withoutOrganizationUserName: process.env.withoutOrganizationUserName ?? '',
  groupId: process.env.groupId ?? '',
  pipelineName: process.env.pipelineName ?? '',
  isEmailActivation: process.env.isEmailActivation ?? '',

  fakeMailUrl: 'https://www.fakemail.net/',
  newFirstName: 'TestFirstName',
  newLastName: 'TestLastName',
  newAccountWithOrganizationUserName: '',
  newAccountWithOrganizationPassword: 'Testadmin123!',
  newAccountWithoutOrganizationUserName: '',
  newAccountWithoutOrganizationPassword: 'Testadmin123!',
  twoFaSecret: 'GNDUIRCCKRETINSD',
  twoFaSecretMicrosoft: 'klmjtf2wshtvr2g6',
  azureUsername: 'ognjen.r@az.jaaq.org'
};
