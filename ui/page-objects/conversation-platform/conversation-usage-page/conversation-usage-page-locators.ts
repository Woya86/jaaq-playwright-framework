import { Locator, Page } from 'playwright/test';
import { BaseLocators } from '../../../base-models/base-locators';
import { IConversationData } from '../../../types/data';
import { conversationData } from '../../../data/conversation/ConversationData';

export class ConversationUsagePageLocators extends BaseLocators {
  public conversationData: IConversationData;

  public distributeConversationLink: Locator;

  public addNewUsageButton: Locator;

  public websiteUrlTextbox: Locator;

  public nextButton: Locator;

  public backgroundColour: Locator;

  public bannerFont: Locator;

  public questionsFont: Locator;

  public buttonBackground: Locator;

  public logosBackground: Locator;

  public textFont: Locator;

  public textFontOption: Locator;

  public topRightLogoInput: Locator;

  public topLogoUrl: Locator;

  public bottomLogoInput: Locator;

  public bottomLogoUrl: Locator;

  public infoButtonCheck: Locator;

  public feedbackCheck: Locator;

  public sendToCmsButton: Locator;

  public successMessage: Locator;

  public menageUsagesButton: Locator;

  public deleteUsageButton: Locator;

  public confirmDeleteUsageButton: Locator;

  public usageDeletedMessage: Locator;

  public conversationButton: Locator;

  constructor(page: Page) {
    super(page);
    this.conversationData = conversationData;
    this.distributeConversationLink = page.getByRole('link', {
      name: 'Distribute Conversations'
    });
    this.addNewUsageButton = page.getByRole('menuitem', { name: 'Add new usage' });
    this.websiteUrlTextbox = page.getByRole('textbox');
    this.nextButton = page.getByRole('button', { name: 'Next' });
    this.backgroundColour = page
      .locator('div')
      .filter({ hasText: /^Background$/ })
      .getByRole('textbox');
    this.bannerFont = page
      .locator('div')
      .filter({ hasText: /^Banner Font$/ })
      .getByRole('textbox');
    this.questionsFont = page
      .locator('div')
      .filter({ hasText: /^Questions and groups font colour$/ })
      .getByRole('textbox');
    this.buttonBackground = page
      .locator('div')
      .filter({ hasText: /^Button Background$/ })
      .getByRole('textbox');
    this.logosBackground = page
      .locator('div')
      .filter({ hasText: /^Logos Background$/ })
      .getByRole('textbox');
    this.textFont = page.getByText('Default');
    this.textFontOption = page.getByRole('option', {
      name: this.conversationData.conversationTextFont
    });
    this.topRightLogoInput = page
      .locator('input[type="file"][accept="image/*"]').first()
    this.topLogoUrl = page.locator('input[type="text"]').nth(1);
    this.bottomLogoInput = page
    .locator('input[type="file"][accept="image/*"]').nth(1);
    this.bottomLogoUrl = page.locator('input[type="text"]').nth(2);
    this.infoButtonCheck = page.getByLabel('Enable info button');
    this.feedbackCheck = page.getByLabel('Enable feedback widget');
    this.sendToCmsButton = page.getByRole('menuitem', { name: 'Send to CMS' });
    this.successMessage = page.getByText('Conversation successfully');
    this.menageUsagesButton = this.page.getByRole('menuitem', {
      name: 'Manage usages'
    });
    this.deleteUsageButton = this.page
      .getByRole('row', { name: new RegExp(this.conversationData.conversationUsageUrl) })
      .getByRole('button')
      .nth(2);
    this.confirmDeleteUsageButton = this.page.getByRole('button', {
      name: 'Delete Usage'
    });
    this.usageDeletedMessage = this.page.getByText('Usage successfully deleted.');
    this.conversationButton = this.page
      .getByRole('row', { name: new RegExp('Demo') })
      .getByRole('button');
  }
}
