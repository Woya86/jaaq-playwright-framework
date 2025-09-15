import { Page } from 'playwright/test';
import { IBaseData } from '../types/data';

export class BaseLocators<D extends IBaseData = IBaseData> {
  protected page: Page;

  protected data: D = {} as D;

  constructor(page: Page) {
    this.page = page;
  }

  public setData(data: D) {
    this.data = data;
  }
}
