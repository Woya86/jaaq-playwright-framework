import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class ConversationPlatformLocators extends BaseLocators {
  public emailField: Locator;

  public passwordField: Locator;

  public signInButton: Locator;

  public allConversationButton: Locator;

  public selectConversation: Locator;

  public editConversation: Locator;

  public deleteConversationButton: Locator;

  public confirmDeleteButton: Locator;

  public deleteMessage: Locator;

  public enterCodeField: Locator;

  public verifyButton: Locator;

  public logedInLocator: Locator;

  constructor(page: Page) {
    super(page);
    this.emailField = this.page.getByLabel('Email Address *');
    this.passwordField = this.page.getByLabel('Password *');
    this.signInButton = this.page.getByRole('button', {
      name: 'Sign in'
    });
    this.allConversationButton = this.page.getByRole('link', {
      name: 'All Conversations'
    });
    this.selectConversation = this.page
      .getByRole('row', { name: new RegExp('Demo') })
      .getByRole('button').first();
    this.editConversation = this.page.getByText('Edit Conversation');
    this.deleteConversationButton = this.page.getByText('Delete Conversation');
    this.confirmDeleteButton = this.page.getByRole('button', {
      name: 'Delete Conversation'
    });
    this.deleteMessage = this.page.getByText('Conversation successfully');
    this.enterCodeField = this.page.getByLabel('Enter code *');
    this.verifyButton = this.page.getByRole('button', { name: 'Verify' });
    this.logedInLocator = this.page.getByRole('heading', { name: 'Create Conversation' });
  }
}
