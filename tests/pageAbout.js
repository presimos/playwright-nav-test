import { BasePage } from "./pageBase";
import { expect } from "playwright/test";

export class About extends BasePage {
  constructor(page) {
    super(page);
  }

  async checkPageLoaded() {
    const heading = this.header;
    await expect(heading).toHaveText('About');
  }
}
