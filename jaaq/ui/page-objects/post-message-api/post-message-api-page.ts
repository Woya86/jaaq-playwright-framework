import { Page, Locator, expect, FrameLocator } from 'playwright/test';
import { getRandomNumber } from '../../utils/generators/get-random-number';
import { isVideoPaused } from '../../utils/video-player/video-player-actions';
import { BasePage } from '../../base-models/base-page';
import { PostMessageApiLocators } from './post-message-api-locators';

export class PostMessageApi extends BasePage<PostMessageApiLocators> {
  constructor(page: Page) {
    super(page, PostMessageApiLocators);
  }

  async questionClickEvent(clicks: number): Promise<void> {
    let clicksCount: number = 0;

    if (!this.locators.iframeElement) {
      throw new Error('Failed to switch to the iframe');
    }

    await this.page.evaluate(() => {
      const handleQuestionClickEvent = (eventData: {
        eventName: string;
        transcript: string | null;
      }): void => {
        if (eventData?.eventName === 'jaaqPlayerQuestionButtonClick') {
          console.log('Question Click Event:', eventData);
          if (eventData.transcript && eventData.transcript.length > 0) {
            console.log('Transcript:', eventData.transcript);
          } else {
            console.error('Empty or invalid transcript');
          }
        }
      };

      window.addEventListener('message', (event) => {
        const eventData = event.data;
        handleQuestionClickEvent(eventData);
      });
    });

    while (clicksCount < clicks && !this.locators.isEmpty) {
      const randomIndex = getRandomNumber(10, 1);
      const randomQuestionButton: Locator = await this.locators.iframeElement
        .locator(`button[name="question"]`)
        .nth(randomIndex);

      if (randomQuestionButton) {
        await this.clickElement(randomQuestionButton);
        await this.page.waitForTimeout(1000);
        this.page.on('console', async (msg) => {
          this.locators.consoleMessages.push(msg.text());
        });
        if (
          this.locators.consoleMessages.some((msg) => msg.includes('Empty or invalid transcript'))
        ) {
          this.locators.isEmpty = true;
        } else {
          console.log('no empty transcripts on click the question event');
        }
      } else {
        throw new Error('Question element not found');
      }

      clicksCount++;
    }

    expect(this.locators.isEmpty).toBeFalsy();
  }

  async pauseVideoEvent(clicks: number): Promise<void> {
    let clicksCount: number = 0;

    if (!this.locators.iframeElement) {
      throw new Error('Failed to switch to the iframe');
    }

    await this.page.evaluate(() => {
      const handleQuestionClickEvent = (eventData: {
        eventName: string;
        timestamp: string | null;
      }): void => {
        if (eventData?.eventName === 'jaaqPlayerVideoPaused') {
          console.log('Pause Video Event', eventData);
          if (
            eventData.timestamp &&
            eventData.timestamp.length > 0 &&
            eventData.timestamp != '00:00:00.000000'
          ) {
            console.log('Timestamp', eventData.timestamp);
          } else {
            console.error('Empty or invalid timestamp');
          }
        }
      };

      window.addEventListener('message', (event) => {
        const eventData = event.data;
        handleQuestionClickEvent(eventData);
      });
    });

    const randomIndex = getRandomNumber(10, 1);
    const randomIndexPause = getRandomNumber(3, 1);
    const randomQuestionButton: Locator = await this.locators.iframeElement
      .locator(`button[name="question"]`)
      .nth(randomIndex);
    await this.clickElement(randomQuestionButton);
    await this.clickElement(this.locators.experimentSettingsButton, 1000);

    while (clicksCount < clicks && !this.locators.isEmpty) {
      await this.page.waitForTimeout(randomIndexPause * 1000);
      await this.clickElement(this.locators.experimentSettingsButton);

      this.page.on('console', async (msg) => {
        this.locators.consoleMessages.push(msg.text());
      });
      if (this.locators.consoleMessages.some((msg) => msg.includes('Empty or invalid timestamp'))) {
        this.locators.isEmpty = true;
      } else {
        console.log('no empty timestamps on pause the video event');
      }

      clicksCount++;
    }
    expect(this.locators.isEmpty).toBeFalsy();
  }

  async videoProgressEvent(clicks: number): Promise<void> {
    let clicksCount: number = 0;

    if (!this.locators.iframeElement) {
      throw new Error('Failed to switch to the iframe');
    }

    await this.page.evaluate(() => {
      const handleQuestionClickEvent = (eventData: {
        eventName: string;
        timestamp: string | null;
      }): void => {
        if (eventData?.eventName === 'jaaqPlayerVideoPlayback') {
          console.log('Playback Video Event', eventData);
          if (
            eventData.timestamp &&
            eventData.timestamp.length > 0 &&
            eventData.timestamp != '00:00:00.000000'
          ) {
            console.log('Timestamp', eventData.timestamp);
          } else {
            console.error('Empty or invalid timestamp');
          }
        }
      };

      window.addEventListener('message', (event) => {
        const eventData = event.data;
        handleQuestionClickEvent(eventData);
      });
    });

    const randomIndex = getRandomNumber(10, 1);
    const randomIndexPause = getRandomNumber(3, 1);
    const randomQuestionButton: Locator = await this.locators.iframeElement
      .locator(`button[name="question"]`)
      .nth(randomIndex);
    await this.clickElement(randomQuestionButton);
    await this.clickElement(this.locators.experimentSettingsButton, 1000);

    while (clicksCount < clicks && !this.locators.isEmpty) {
      await this.page.waitForTimeout(randomIndexPause * 1000);

      this.page.on('console', async (msg) => {
        this.locators.consoleMessages.push(msg.text());
      });
      if (this.locators.consoleMessages.some((msg) => msg.includes('Empty or invalid timestamp'))) {
        this.locators.isEmpty = true;
      } else {
        console.log('no empty timestamps on playback video event');
      }

      clicksCount++;
    }
    expect(this.locators.isEmpty).toBeFalsy();
  }

  async handleNextVideo(clicks: number): Promise<void> {
    let clicksCount: number = 0;

    if (!this.locators.iframeElement) {
      throw new Error('Failed to switch to the iframe');
    }

    await this.page.evaluate(() => {
      const handleNextVideoEvent = (eventData: {
        eventName: string;
        timestamp: string | null;
        questionText: string | null;
      }): void => {
        if (eventData?.eventName === 'handleNextVideo') {
          console.log('Next Video Event', eventData);
          if (eventData.questionText === 'What does it feel like to have depression?') {
            console.log('question name', eventData.questionText);
          } else {
            console.error('Empty or invalid question');
          }
        }
      };

      window.addEventListener('message', (event) => {
        const eventData = event.data;
        handleNextVideoEvent(eventData);
      });
    });

    const randomIndex = getRandomNumber(10, 1);
    const randomQuestionButton: Locator = await this.locators.iframeElement
      .locator(`button[name="question"]`)
      .nth(randomIndex);
    await this.clickElement(randomQuestionButton);
    await this.clickElement(this.locators.experimentSettingsButton, 500);

    while (clicksCount < clicks && !this.locators.isEmpty) {
      // await this.page
      //   .frameLocator('iframe[title="jaaq-iframe"]')
      //   .getByRole('button', { name: 'What is depression?' })
      //   .waitFor();
      await this.page
        .frameLocator('iframe[title="jaaq-iframe"]')
        .getByRole('button', { name: 'What is depression?' })
        .click();
      // await this.page.frameLocator('iframe[title="jaaq-iframe"]').getByRole('slider').waitFor();
      await this.page.frameLocator('iframe[title="jaaq-iframe"]').getByRole('slider').fill('98');
      await this.page
        .frameLocator('iframe[title="jaaq-iframe"]')
        .getByText('Next QuestionWhat does it')
        .waitFor();
      await this.page.waitForTimeout(10000);

      this.page.on('console', async (msg) => {
        this.locators.consoleMessages.push(msg.text());
      });
      if (this.locators.consoleMessages.some((msg) => msg.includes('Empty or invalid question'))) {
        this.locators.isEmpty = true;
      } else {
        console.log('next question is played');
      }
      clicksCount++;
    }

    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeFalsy();
    expect(this.locators.isEmpty).toBeFalsy();
  }

  async videoButtonClickOut(clicks: number): Promise<void> {
    let clicksCount: number = 0;
    const previousPage = this.page;

    const iframeElement: FrameLocator = await this.page.frameLocator('iframe[title="jaaq-iframe"]');
    if (!iframeElement) {
      throw new Error('Failed to switch to the iframe');
    }

    await this.page.evaluate(() => {
      const handleClickoutEvent = (eventData: {
        eventName: string;
        timestamp: string | null;
      }): void => {
        if (eventData?.eventName === 'jaaqPlayerOverlayingVideoButtonClick') {
          console.log('Clickout event', eventData);
          if (
            eventData.timestamp &&
            eventData.timestamp.length > 0 &&
            eventData.timestamp != '00:00:00.000000'
          ) {
            console.log('timestamp', eventData.timestamp);
          } else {
            console.error('Empty or invalid timestamp');
          }
        }
      };

      window.addEventListener('message', (event) => {
        const eventData = event.data;
        handleClickoutEvent(eventData);
      });
    });

    const randomIndex = getRandomNumber(10, 1);
    const randomQuestionButton: Locator = await this.locators.iframeElement
      .locator(`button[name="question"]`)
      .nth(randomIndex);
    await this.clickElement(randomQuestionButton);

    await this.page.waitForTimeout(500);
    while (clicks > clicksCount && !this.locators.isEmpty) {
      // await this.page
      //   .frameLocator('iframe[title="jaaq-iframe"]')
      //   .getByRole('link', { name: 'Visit Link' })
      //   .waitFor();
      await this.page
        .frameLocator('iframe[title="jaaq-iframe"]')
        .getByRole('link', { name: 'Visit Link' })
        .click();
      const newPage = await this.page.waitForEvent('popup');
      await newPage.waitForLoadState('networkidle');
      await newPage.close();
      await previousPage.bringToFront();

      this.page.on('console', async (msg) => {
        this.locators.consoleMessages.push(msg.text());
      });
      if (this.locators.consoleMessages.some((msg) => msg.includes('Empty or invalid timestamp'))) {
        this.locators.isEmpty = true;
      } else {
        console.log('timestamp of redirection provided');
      }
      clicksCount++;
    }
    expect(await isVideoPaused(this.page, this.locators.videoElement)).toBeFalsy();
    expect(this.locators.isEmpty).toBeFalsy();
  }
}
