# Introduction
E2E Automated tests cover end-to-end functionalities of the website from the UI perspective, representing user interaction with our application. These tests verify that all functionalities work as intended. The JAAQ websites primarily serve as platforms for consuming video content; therefore, the tests are written accordingly to ensure a seamless user experience.

# Getting Started
To get started with the project:
1. **Pull the code from the repository.**
2. **Install Playwright on your local machine using the command:** `npx install playwright`
3. **Run** `npm install` **to install dependencies and extra packages.**
4. **Create a .env file in your solution and populate it with the necessary data from the JAAQ shared drive here `https://docs.google.com/document/d/1M7EkuK4mMTvIwQnE22_Zv1LnZ_ZH9-Ya823PPnVAa9w/edit?usp=sharing`.** This step is crucial for the tests to work seamlessly.

# Build and Test
To build and test the code:
1. **Test data from the .env file is required for proper test execution**.
2. There are two scripts for running tests:
   - **`npm test`:** This script runs tests in headless mode, which is suitable for test execution to verify that all tests are passing.
   - **`npm test-headed`:** This script runs tests in headed mode, which is beneficial for development purposes of individual tests.

# Contribute
1. ESLint rules are implemented to define strict rules for formatting and naming conventions. You can find these rules in the `.eslintrc.json` file.
2. **Before committing any changes, it's necessary to run the command** `npm run lint` **to verify adherence to the required conventions.**
3. The same verification is implemented in the pipeline. **To successfully commit changes, naming conventions and formatting must be respected.**