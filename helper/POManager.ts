import { Page } from '@playwright/test';
import { HomepageHelper } from './HomepageHelper';

export class POManager {
  readonly page: Page;
  private _homepageHelper: HomepageHelper | null = null;

  constructor(page: Page) {
    this.page = page;
  }

  getHomepageHelper(): HomepageHelper {
    if (!this._homepageHelper) {
      this._homepageHelper = new HomepageHelper(this.page);
    }
    return this._homepageHelper;
  }
}
