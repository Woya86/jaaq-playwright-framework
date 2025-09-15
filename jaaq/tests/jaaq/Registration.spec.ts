import { test } from '../../ui/base-models/base-test';
import { LoginEntry } from '../../ui/enums/LoginEnums';
import { loginData } from '../../ui/data/login/LoginData';

// test('Register_new_account_website_with_organization', async ({ loginPage, fakeMail }) => {
//   test.setTimeout(250000);

//   loginPage.setData(loginData);
//   fakeMail.setData(loginData);

//   const isEmailActivation = loginData.isEmailActivation;
//   console.log(isEmailActivation);
//   if (isEmailActivation === 'true') {
//     await loginPage.createNewAccount(LoginEntry.WITH_ORGANIZATION, fakeMail);
//   } else if (isEmailActivation === 'false') {
//     await loginPage.createNewAccount(LoginEntry.WITH_ORGANIZATION);
//   } else {
//     throw new Error(
//       'Invalid setting for email activation option, use the values of "true" or "false"'
//     );
//   }
//   await loginPage.login(LoginEntry.NEW_WITH_ORGANIZATION, LoginEntry.ORGANIZATION);
// });

test('Register_new_account_website_without_organization', async ({ loginPage, fakeMail }) => {
  test.setTimeout(250000);

  loginPage.setData(loginData);
  fakeMail.setData(loginData);

  const isEmailActivation = loginData.isEmailActivation;
  if (isEmailActivation === 'true') {
    await loginPage.createNewAccount(LoginEntry.WITHOUT_ORGANIZATION, fakeMail);
  } else if (isEmailActivation === 'false') {
    await loginPage.createNewAccount(LoginEntry.WITHOUT_ORGANIZATION);
  } else {
    throw new Error(
      'Invalid setting for email activation option, use the values of "true" or "false"'
    );
  }
  await loginPage.login(LoginEntry.NEW_WITHOUT_ORGANIZATION, LoginEntry.LOCAL);
});

// test('Register_new_account_website_with_organization_loop', async ({ loginPage, fakeMail }) => {
//   test.setTimeout(43200000);
// while (true){
//   let counter = 1
//   loginPage.setData(loginData);
//   fakeMail.setData(loginData);

//   const isEmailActivation = loginData.isEmailActivation;
//   console.log(isEmailActivation);
//   if (isEmailActivation === 'true') {
//     await loginPage.createNewAccount(LoginEntry.WITH_ORGANIZATION, fakeMail);
//   } else if (isEmailActivation === 'false') {
//     await loginPage.createNewAccount(LoginEntry.WITH_ORGANIZATION);
//   } else {
//     throw new Error(
//       'Invalid setting for email activation option, use the values of "true" or "false"'
//     );
//   }
//   await loginPage.login(LoginEntry.NEW_WITH_ORGANIZATION, LoginEntry.ORGANIZATION);
//   console.log(`Created account: ${counter}`)
//   counter ++
// }
// });
