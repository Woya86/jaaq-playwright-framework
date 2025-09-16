import { test } from '../ui/base-models/base-test';
import { LoginEntry } from '../ui/enums/LoginEnums';
import { loginData } from '../ui/data/login/LoginData';
import { execSync } from 'child_process';
import logger from '../logger';

test.use({ storageState: { cookies: [], origins: [] } });

async function updateAzureDevOpsVariable(
  variableName: string,
  variableValue: string
): Promise<void> {
  try {
    const groupId = loginData.groupId;
    const pipelineName = loginData.pipelineName;
    execSync(
      `az pipelines variable-group variable update --group-id ${groupId} --name ${variableName} --value ${variableValue} --org https://dev.azure.com/JAAQ123 --project "${pipelineName}"`
    );
    logger.info(`Successfully updated ${variableName} in Azure DevOps.`);
  } catch (error) {
    logger.info(`Error updating Azure DevOps variable ${variableName}: ${error}`);
  }
}

// test.skip('Register_new_account_website_with_organization', async ({ loginPage, fakeMail }) => {
//   test.setTimeout(210000);

//   loginPage.setData(loginData);
//   fakeMail.setData(loginData);
//   const isEmailActivation = loginData.isEmailActivation;

//   logger.info('Creating account with organization...');
//   if (isEmailActivation === 'true') {
//     await loginPage.createNewAccount(LoginEntry.WITH_ORGANIZATION, fakeMail);
//   } else if (isEmailActivation === 'false') {
//     await loginPage.createNewAccount(LoginEntry.WITH_ORGANIZATION);
//   } else {
//     throw new Error(
//       'Invalid setting for email activation option, use the values of "true" or "false"'
//     );
//   }

//   const updatedLoginDataWithOrg = loginPage.getLoginData();
//   loginData.newAccountWithOrganizationUserName =
//     updatedLoginDataWithOrg.newAccountWithOrganizationUserName;
//   loginData.newAccountWithOrganizationPassword =
//     updatedLoginDataWithOrg.newAccountWithOrganizationPassword;
//   logger.info('Account with organization created successfully.');

//   await updateAzureDevOpsVariable(
//     'withOrganizationUserName',
//     loginData.newAccountWithOrganizationUserName
//   );
//   await updateAzureDevOpsVariable(
//     'withOrganizationPassword',
//     loginData.newAccountWithOrganizationPassword
//   );
// });

test('Register_new_account_website_without_organization', async ({ loginPage, fakeMail }) => {
  test.setTimeout(210000);

  loginPage.setData(loginData);
  fakeMail.setData(loginData);
  const isEmailActivation = loginData.isEmailActivation;

  logger.info('Creating account without organization...');
  if (isEmailActivation === 'true') {
    await loginPage.createNewAccount(LoginEntry.WITHOUT_ORGANIZATION, fakeMail);
  } else if (isEmailActivation === 'false') {
    await loginPage.createNewAccount(LoginEntry.WITHOUT_ORGANIZATION);
  } else {
    throw new Error(
      'Invalid setting for email activation option, use the values of "true" or "false"'
    );
  }

  const updatedLoginDataWithoutOrg = loginPage.getLoginData();
  loginData.newAccountWithoutOrganizationUserName =
    updatedLoginDataWithoutOrg.newAccountWithoutOrganizationUserName;
  loginData.newAccountWithoutOrganizationPassword =
    updatedLoginDataWithoutOrg.newAccountWithoutOrganizationPassword;
  logger.info('Account without organization created successfully.');

  await updateAzureDevOpsVariable(
    'withoutOrganizationUserName',
    loginData.newAccountWithoutOrganizationUserName
  );
  await updateAzureDevOpsVariable(
    'withoutOrganizationPassword',
    loginData.newAccountWithoutOrganizationPassword
  );
});
