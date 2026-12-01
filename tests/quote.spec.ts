import { expect, test, type Page } from '@playwright/test';
import { collectErrors, smallMoveToCheck } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The move/ })).toBeVisible();
}
const from = (page: Page) => page.getByRole('group', { name: 'Moving from' });
const to = (page: Page) => page.getByRole('group', { name: 'Moving to' });

test('a home removal from the first step to a receipt: six steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The move' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Home removals/ }).check();
  await page.getByRole('radio', { name: 'Three bedrooms', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /From and to/ })).toBeFocused();
  await expect(page.getByText('Areas and postcode districts only')).toBeVisible();
  await from(page).getByLabel('Area or town').fill('Didsbury');
  await from(page).getByLabel(/Postcode district/).fill('M20');
  await to(page).getByLabel('Area or town').fill('Heaton Moor');
  await to(page).getByLabel(/Postcode district/).fill('SK4');
  await page.getByRole('group', { name: /Getting things out/ }).getByRole('checkbox', { name: 'Stairs inside the home' }).check();
  await page.getByRole('group', { name: /Getting things out/ }).getByRole('checkbox', { name: /permit/ }).check();
  await page.getByRole('group', { name: /Getting things in/ }).getByRole('checkbox', { name: 'A flat with a lift' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /When/ })).toBeFocused();
  await page.getByRole('radio', { name: 'In two to three months' }).check();
  await page.getByRole('radio', { name: 'Expected, not confirmed yet' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Packing and extras/ })).toBeFocused();
  await page.getByRole('radio', { name: /Please pack the fragile things/ }).check();
  await page.getByRole('group', { name: /take apart/ }).getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('radio', { name: 'For a few days between homes' }).check();
  await page.getByRole('checkbox', { name: 'A piano' }).check();
  await page.getByRole('radio', { name: /A video call/ }).check();
  await page.getByLabel(/Anything else we should know/).fill('A shared drive at the new house.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@upsticks-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  for (const words of ['Home removals', 'Three bedrooms', 'Didsbury, M20', 'Heaton Moor, SK4', 'Stairs inside the home', 'In two to three months', 'A piano', 'A video call']) await expect(review).toContainText(words);
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The move/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Home removals/ })).toBeFocused();
  await page.getByRole('radio', { name: /Storage/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText(/Choose/);
  await expect(page.getByRole('group', { name: 'Roughly how much to store?' })).toHaveAttribute('aria-describedby', /error/);
});

test('the form asks what a remover needs — never a full address, valuables, codes, an empty home or bank details', async ({ page }) => {
  await openForm(page, '?service=home-removals');
  await page.getByRole('radio', { name: 'Two bedrooms', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  // No street-address field anywhere in the form: areas and postcode districts only.
  await expect(page.locator('input[autocomplete="street-address"]')).toHaveCount(0);
  await expect(page.getByLabel(/^Address/)).toHaveCount(0);
  await expect(page.getByRole('group', { name: /Getting things out/ })).toBeVisible();
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['alarm code', 'sort code', 'account number', 'passport', 'driving licence', 'value of your', 'inventory']) expect(words, never).not.toContain(never);
  await expect(page.getByText('there is no need to list, photograph or value what you own')).toBeAttached();
});

test('a full postcode gets a gentle offer to keep only the district', async ({ page }) => {
  await openForm(page, '?service=small-moves');
  await page.getByRole('radio', { name: 'A few large items' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  const postcode = from(page).getByLabel(/Postcode district/);
  await postcode.fill('m20 2ab');
  await page.getByRole('button', { name: 'Keep only M20' }).click();
  await expect(postcode).toHaveValue('M20');
  await expect(page.getByRole('button', { name: /Keep only/ })).toHaveCount(0);
  await to(page).getByLabel(/Postcode district/).fill('SK4 3XX');
  await page.getByRole('button', { name: 'Keep only SK4' }).click();
  await expect(to(page).getByLabel(/Postcode district/)).toHaveValue('SK4');
});

test('the questions follow the service: storage asks how much and how long, not where to', async ({ page }) => {
  await openForm(page, '?service=storage');
  await page.getByRole('radio', { name: 'About a room’s worth' }).check();
  await page.getByRole('radio', { name: 'A few months' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('group', { name: 'Where are things now?' })).toBeVisible();
  await expect(to(page)).toHaveCount(0);
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await smallMoveToCheck(page);
  await page.getByRole('button', { name: /Change\s*your details/ }).click();
  await page.getByRole('textbox', { name: /^Email/ }).fill('');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@upsticks-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0161 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the move/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The move/ })).toBeFocused();
});

test('the done steps can be revisited from the strip of boxes', async ({ page }) => {
  await smallMoveToCheck(page);
  await page.getByRole('button', { name: /From and to.*change/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /From and to/ })).toBeFocused();
  await expect(from(page).getByLabel('Area or town')).toHaveValue('Didsbury');
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0161 496 0347' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
