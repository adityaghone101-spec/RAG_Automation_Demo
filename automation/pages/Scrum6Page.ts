import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object for SCRUM-6: AutomationExercise Login Module
 * Uses stable `data-qa` locators matching CHIP_Web_Automation POM style.
 */
export class Scrum6Page extends BasePage {
  readonly loginHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsError: Locator;

  constructor(page: Page) {
    super(page);
    this.loginHeading = page.getByRole('heading', { name: /Login to your account/i });
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.invalidCredentialsError = page.getByText(/Your email or password is incorrect!/i);
  }

  async openFeature(): Promise<void> {
    await this.open();
    await expect(this.loginHeading).toBeVisible();
  }

  async attemptLogin(email: string, password: string): Promise<void> {
    await this.fillWithHighlight(this.emailInput, email, 'Enter Login Email');
    await this.fillWithHighlight(this.passwordInput, password, 'Enter Login Password');
    await this.clickWithHighlight(this.loginButton, 'Click Login');
  }
}
