import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';
import { IConversationData } from '../../../types/data';
import { conversationData } from '../../../data/conversation/ConversationData';

export class CmsPageLocators extends BaseLocators {
  private conversationData: IConversationData;

  public contentButton: Locator;

  public conentOptions: Locator;

  public reloadButton: Locator;

  public conversationManagerTab: Locator;

  public searchField: Locator;

  public conversationSelect: Locator;

  public addCoverMedia: Locator;

  public selectImgItem: Locator;

  public selectImg: Locator;

  public choseImg: Locator;

  public selectButton: Locator;

  public addCreatorPageButton: Locator;

  public backButton: Locator;

  public expandButtonForSites: Locator;

  public expandButtonForVegaSite: Locator;

  public expandButtonForCreatorPages: Locator;

  public expandButtonForCreatorVega: Locator;

  public searchCreator: Locator;

  public selectCreatorPage: Locator;

  public submitButton: Locator;

  public saveAndPublishButton: Locator;

  public discardChangesButton: Locator;

  public expandButtonForCmsTestWebsite: Locator;

  public generalInfoLabel: Locator;

  public expandWebsiteButton: Locator;

  public subdomainField: Locator;

  public buildInitiated: Locator;

  public buildInProgress: Locator;

  public buildCompleted: Locator;

  public loginRequiredToogle: Locator;

  public hideFromSearchToogle: Locator;

  public websiteEmailField: Locator;

  public expandVegaSite: Locator;

  public actionsButton: Locator;

  public conversationReferenceButton: Locator;

  public conversationReferenceInfo: Locator;

  public cloneTheWebsiteButton: Locator;

  public siteName: Locator;

  public newSubdomain: Locator;

  public cloneButton: Locator;

  public cloneSuccessMesage: Locator;

  public cloningMessage1: Locator;

  public cloningMessage2: Locator;

  public cloningMessage3: Locator;

  public cloningMessage4: Locator;

  public cloningMessage5: Locator;

  public cloningMessage6: Locator;

  public openContextMenuVega: Locator;

  public doSomethingElseButton: Locator;

  public deleteButton: Locator;

  public okButton: Locator;

  public deletedMessage: Locator;

  public selectFolder: Locator;

  public selectNextFolder: Locator;

  constructor(page: Page) {
    super(page);
    this.conversationData = conversationData;
    this.contentButton = page.getByRole('link', { name: 'Content' });
    this.conentOptions = page.getByRole('button', { name: 'Open context node for Content' });
    this.reloadButton = page.getByRole('button', { name: 'Reload' });
    this.conversationManagerTab = page.getByRole('link', { name: 'Conversation Manager' });
    this.searchField = page.getByPlaceholder('Type to search...');
    this.conversationSelect = page.getByRole('link', {
      name: this.conversationData.conversationTitle
    });
    this.addCoverMedia = page.getByRole('button', { name: 'Add content' });
    this.selectImgItem = page.getByRole('button', { name: 'Image Item' });
    this.selectImg = page.getByRole('button', { name: 'Add', exact: true });
    this.selectFolder = page.getByRole('button', { name: 'Sites Sites' });
    this.selectNextFolder = page.getByRole('button', { name: 'jaaq.org jaaq.org' });
    this.choseImg = page.getByRole('button', { name: this.conversationData.conversationImgLabel });
    this.selectButton = page.getByRole('button', { name: 'Select', exact: true });
    this.addCreatorPageButton = page.getByLabel('Creator Pages: Add');
    this.backButton = page.getByRole('button', { name: 'Back /' });
    this.expandButtonForSites = page
      .locator('form[name="propertySettingsForm"]')
      .getByRole('button', { name: 'Expand child items for Sites' });
    this.expandButtonForVegaSite = page
      .getByRole('button', { name: 'Expand child items for vega', exact: true })
      .first();
    this.expandButtonForCreatorPages = page.getByText(
      'Expand child items for Creator Pages Creator Pages ••• Open context menu for'
    );
    this.expandButtonForCreatorVega = page
      .locator(
        'button[data-element="tree-item-expand"].umb-tree-item__arrow.umb-outline.btn-reset[ng-click="load(node, $event)"]'
      )
      .nth(20);
    this.searchCreator = page.getByLabel('Type to search...');
    this.selectCreatorPage = page.getByRole('button', { name: 'Conversation Platform test' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.discardChangesButton = page.getByRole('button', { name: 'Stay' });
    this.expandButtonForCmsTestWebsite = page.getByText(
      'Expand child items for vegacms vegacms ••• Open context menu for vegacms'
    );
    this.generalInfoLabel = page.getByText('Frontend Application Subdomain');
    this.expandWebsiteButton = page.getByRole('button', { name: 'Expand child items for Sites' });
    this.subdomainField = page.getByLabel('Frontend Application Subdomain');
    this.buildInitiated = page.getByText('BUILD INITIATED');
    this.buildInProgress = page.getByText('BUILD IN PROGRESS (the site');
    this.buildCompleted = page.getByText('BUILD COMPLETED SUCCESSFULLY');
    this.loginRequiredToogle = page.getByLabel('Log In Required');
    this.hideFromSearchToogle = page.getByLabel('Hide Site From Search Engines');
    this.websiteEmailField = this.page.getByPlaceholder('Enter your email address');
    this.expandVegaSite = this.page.getByRole('link', { name: 'vega', exact: true });
    this.actionsButton = this.page.getByRole('button', { name: 'Actions' });
    this.conversationReferenceButton = this.page.getByRole('tab', {
      name: 'Conversation References Overview'
    });
    this.conversationReferenceInfo = this.page.getByText(
      'Number Of Published Conversation References 1/'
    );
    this.cloneTheWebsiteButton = this.page.getByRole('button', { name: 'Clone the Site vega' });
    this.siteName = this.page.locator('#newSiteName');
    this.newSubdomain = this.page.locator('#newSiteSubdomain');
    this.cloneButton = this.page.getByRole('button', { name: 'Clone', exact: true });
    this.cloneSuccessMesage = this.page.getByText('Success: Site cloning');
    this.cloningMessage1 = this.page.getByText('Wait: Site cloning has');
    this.cloningMessage2 = this.page.getByText(
      'Wait: Cloning topics and subtopics...please wait ×'
    );
    this.cloningMessage3 = this.page.getByText('Cloning creator pages...');
    this.cloningMessage4 = this.page.getByText('Wait: Cloning creator pages...please wait ×');
    this.cloningMessage5 = this.page.getByText('Wait: Cloning conversations');
    this.cloningMessage6 = this.page.getByText('Wait: Cloning legal pages...');
    this.openContextMenuVega = this.page.getByRole('button', {
      name: 'Open context menu for vegacms',
      exact: true
    });
    this.doSomethingElseButton = this.page.getByRole('button', { name: 'Do something else' });
    this.deleteButton = this.page.getByRole('button', { name: 'Delete…' });
    this.okButton = this.page.getByRole('button', { name: 'OK' });
    this.deletedMessage = this.page.getByText('vegacms was deleted');
  }
}
