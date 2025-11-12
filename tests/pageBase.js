import { expect } from '@playwright/test';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.header = page.locator('h1');
    this.navHome = page.locator('a[href="index.html"]');
    this.navAbout = page.locator('a[href="about.html"]');
    this.navContact = page.locator('a[href="contact.html"]');
  }

  // Methods nav
  async goHome() {
    await this.navHome.click();
  }

  async goAbout() {
    await this.navAbout.click();
  }

  async goContact() {
    await this.navContact.click();
  }

  // Verification
  async verifySingleHeader() {
    const headers = await this.page.locator('h1').all();
    await expect(headers).toHaveLength(1);
  }
}
