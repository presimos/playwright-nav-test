import { BasePage } from './pageBase';
import { expect } from '@playwright/test';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await this.page.goto('/');
  }

  async checkPageLoaded() {
    // если заголовок виден, значит страница успешно открыта
    const heading = this.header;
    await expect(heading).toHaveText('Home');
  }
}