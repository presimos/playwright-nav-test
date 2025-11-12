import { test, expect } from '@playwright/test';
import { HomePage } from './pageHome.js';
import { About } from './pageAbout.js';
import { Contact } from './pageContact.js';

test.describe('Navigation flow across pages', () => {
  let page;
  let home, about, contact;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    home = new HomePage(page);
    about = new About(page);
    contact = new Contact(page);
  });

  test('Should open Home page successfully', async () => {
    await home.open();                  // открыть главную страницу
    await home.checkPageLoaded();       // проверить, что заголовок = "Home"
    await home.verifySingleHeader();    // убедиться, что на странице только один h1
  });

  test('Go from Home to About and verify title + URL', async () => {
    await home.open();
    await home.checkPageLoaded();

    await home.goAbout();               // перейти на страницу About
    await expect(page).toHaveURL(/about\.html$/);
    await about.checkPageLoaded();
  });

  test('Go from Home to Contact and verify title + URL', async () => {
    await home.open();
    await home.checkPageLoaded();

    await home.goContact();             // переход на Contact
    await expect(page).toHaveURL(/contact\.html$/);
    await contact.checkPageLoaded();
  });

  test('Go from About back to Home and check URL + header', async () => {
    await page.goto('/about.html');
    await about.checkPageLoaded();

    await about.goHome();
    await expect(page).toHaveURL(/index\.html$/);
    await home.checkPageLoaded();
  });
});