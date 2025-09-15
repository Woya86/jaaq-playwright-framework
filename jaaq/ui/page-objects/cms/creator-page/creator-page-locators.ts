import { BaseLocators } from '../../../base-models/base-locators';
import { Page, Locator } from '@playwright/test';

export class CreatorPageLocators extends BaseLocators {
  public expandVegaCmsButton: Locator;

  public selectCreatorPage: Locator;

  public createCreatorPageButton: Locator;

  public addButton: Locator;

  public selectVegaCmsSite: Locator;

  public selectImg: Locator;

  public saveAndPublishButton: Locator;

  public contentPublishedMessage: Locator;

  public nameField: Locator;

  public choseImg: Locator;

  public jaaqOrgImg: Locator;

  public coffeeCupImg: Locator;

  public selectButton: Locator;

  public shortBiography: Locator;

  public mainSubTopic: Locator;

  public expandSiteButton: Locator;

  public expandTopic: Locator;

  public expandTestTopic: Locator;

  public selectTopic: Locator;

  public addSecondarySubTopic: Locator;

  public expandOtherTopics: Locator;

  public selectSubtopic1: Locator;

  public submitButton: Locator;

  public addSocialMediaLink: Locator;

  public addUrl: Locator;

  public addUrlIcon: Locator;

  public addLabel: Locator;

  public creatorPageTree: Locator;

  public searchField: Locator;

  public testCreatorPage: Locator;

  constructor(page: Page) {
    super(page);
    this.expandVegaCmsButton = this.page.getByRole('button', {
      name: 'Expand child items for vegacms',
      exact: true
    });
    this.selectCreatorPage = this.page.getByRole('link', { name: 'Creator Pages' });
    this.createCreatorPageButton = this.page.getByRole('button', { name: 'Create Creator Page' });
    this.addButton = this.page.getByLabel('Site: Add');
    this.selectVegaCmsSite = this.page
      .locator('form[name="propertySettingsForm"]')
      .getByText('Expand child items for vegacms vegacms ••• Open context menu for vegacms');
    this.selectImg = this.page.getByRole('button', { name: 'Add', exact: true });
    this.saveAndPublishButton = this.page.getByRole('button', { name: 'Save and publish' }).first();
    this.contentPublishedMessage = this.page.getByText('Content published:');
    this.nameField = this.page.getByPlaceholder('Enter a name...');
    this.choseImg = this.page.getByRole('button', { name: 'Sites Sites' });
    this.jaaqOrgImg = this.page.getByRole('button', { name: 'jaaq.org jaaq.org' });
    this.coffeeCupImg = this.page.getByRole('button', { name: 'Coffee Cup Double', exact: true });
    this.selectButton = this.page.getByRole('button', { name: 'Select', exact: true });
    this.shortBiography = this.page.getByLabel('Short Biography*');
    this.mainSubTopic = this.page.getByLabel('Main Subtopic: Add');
    this.expandSiteButton = this.page
      .locator('form[name="propertySettingsForm"]')
      .getByRole('button', { name: 'Expand child items for vegacms' });
    this.expandTopic = this.page
      .locator('form[name="propertySettingsForm"]')
      .getByRole('button', { name: 'Topic container' });
    this.expandTestTopic = this.page
      .locator('form[name="propertySettingsForm"]')
      .getByRole('button', { name: 'JovoTestTopic' });
    this.selectTopic = this.page.getByRole('link', { name: 'JovoTestSubtopic' });
    this.addSecondarySubTopic = this.page.getByLabel('Secondary Subtopics: Add');
    this.expandOtherTopics = this.page
      .locator('form[name="propertySettingsForm"]')
      .getByRole('button', { name: 'OTHER TOPICS' });
    this.selectSubtopic1 = this.page.getByRole('link', { name: 'subtopic 1', exact: true });
    this.submitButton = this.page.getByRole('button', { name: 'Submit' });
    this.addSocialMediaLink = this.page.getByRole('button', { name: 'Add content' });
    this.addUrl = this.page.getByLabel('Url*');
    this.addUrlIcon = this.page.getByText('Url* Icon*');
    this.addLabel = this.page.getByLabel('Label');
    this.creatorPageTree = this.page.locator('#tree').getByRole('link', { name: 'Creator Pages' });
    this.searchField = this.page.getByPlaceholder('Type to search...');
    this.testCreatorPage = this.page.getByRole('link', { name: 'Test creator page' });
  }
}
