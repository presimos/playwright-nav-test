import { BasePage } from './pageBase';
import { expect } from '@playwright/test';

export class Contact extends BasePage {
  constructor(page) {
    super(page);
  }

  async checkPageLoaded() {
    // если заголовок появился — страница успешно загрузилась
    const title = this.header;
    await expect(title).toHaveText('Contact');
  }
}