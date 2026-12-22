import suiteData from '../data/scrum-6.data.json';
import { expect, test } from '../fixtures/test.fixture';
import { Scrum6Page } from '../pages/Scrum6Page';

test.describe('SCRUM-6: AutomationExercise Login Module @smoke @regression', () => {
  for (const tc of suiteData.testCases) {
    test(`[${tc.tcId}] [${tc.jiraKey}] ${tc.title} ${tc.tags}`, async ({ page }) => {
      const loginPage = new Scrum6Page(page);

      await test.step(`Open AutomationExercise Login Page (${tc.tcId})`, async () => {
        await loginPage.openFeature();
        await expect(loginPage.emailInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
      });

      if (tc.category === 'Positive') {
        await test.step('Verify Login form UI & interactive controls are ready', async () => {
          await expect(loginPage.emailInput).toHaveAttribute('type', 'email');
          await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
          await expect(loginPage.loginButton).toBeEnabled();
        });
      } else if (tc.category === 'Negative') {
        await test.step('Submit invalid credentials and verify error message', async () => {
          await loginPage.attemptLogin('invalid.qa.user@example.com', 'WrongPass123!');
          await expect(loginPage.invalidCredentialsError).toBeVisible();
        });
      } else if (tc.category === 'Boundary') {
        await test.step('Submit long input & special characters and verify graceful rejection', async () => {
          await loginPage.attemptLogin(`${'a'.repeat(50)}@example.com`, '!@#$%^&*()_+-=1234567890');
          await expect(loginPage.invalidCredentialsError).toBeVisible();
        });
      } else if (tc.category === 'Security') {
        await test.step('Verify SQL injection payload is rejected safely without login bypass', async () => {
          await loginPage.attemptLogin("admin@example.com", "' OR '1'='1");
          await expect(loginPage.invalidCredentialsError).toBeVisible();
          await expect(page).toHaveURL(/\/login/i);
        });
      }
    });
  }
});
