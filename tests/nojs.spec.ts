import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(0161 496 0347\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, its quotation note and what is included', async ({ page }) => {
    await page.goto('/services/packing-service/');
    await expect(page.getByRole('heading', { level: 1, name: 'Packing and unpacking' })).toBeVisible();
    await expect(page.getByText('Quoted after a survey').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('Wardrobe boxes for hanging clothes')).toBeVisible();
  });

  test('the Load Plan still says what each size of move involves', async ({ page }) => {
    await page.goto('/');
    const notes = page.locator('.size-notes');
    await expect(notes).toBeVisible();
    for (const name of ['A studio or one room', 'One bedroom', 'Two bedrooms', 'Three bedrooms', 'Four bedrooms', 'Five bedrooms or more']) await expect(notes.getByText(name, { exact: true })).toBeVisible();
    await expect(page.locator('.size-picker')).toBeHidden();
    await expect(page.locator('.van').first()).toBeVisible();
  });

  test('the parcel label is a plain form that still reaches the request page', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: /From/ }).fill('M20');
    await page.getByRole('button', { name: 'Start my quote' }).click();
    await expect(page).toHaveURL(/\/quote\/\?service=home-removals&from=M20/);
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/an-old-upright-piano/');
    // The project's own photograph (other projects' tiles below are links whose title is the text, so
    // their cover images are decorative by design).
    const photos = page.locator('img.project-cover, .project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(1);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
