import { expect, test } from '@playwright/test';
import { collectErrors } from './site';

// The Load Plan: a cut-away van loaded to the size of a home, with the items
// that need special handling, linked to a request with those answers chosen.
const plan = (page: import('@playwright/test').Page) => page.locator('#load-plan');

test('choosing a home size re-loads the van, names the move and spills into a second van for a large home', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const sizes = page.getByRole('group', { name: 'Size of your home' });
  await expect(sizes.getByRole('button')).toHaveCount(6);
  await expect(sizes.getByRole('button', { name: 'Two bedrooms' })).toHaveAttribute('aria-pressed', 'true');
  const pieces = () => plan(page).locator('.piece').count();
  const twoBed = await pieces();
  expect(twoBed).toBeGreaterThan(15);
  await expect(plan(page).locator('svg.van')).toHaveCount(1);
  await sizes.getByRole('button', { name: 'A studio or one room' }).click();
  await expect(sizes.getByRole('button', { name: 'A studio or one room' })).toHaveAttribute('aria-pressed', 'true');
  await expect(plan(page).locator('.load-card .load-card-title')).toHaveText('A studio or one room');
  expect(await pieces()).toBeLessThan(twoBed);
  await sizes.getByRole('button', { name: 'Five bedrooms or more' }).click();
  await expect(plan(page).locator('svg.van')).toHaveCount(2);
  await expect(plan(page).locator('.vans-drawings')).toHaveAttribute('aria-label', /five bedrooms or more: \d+ boxes labelled by room, .* in 2 loads/);
  expect(errors).toEqual([]);
});

test('special items are added to the load and the card, and the request opens with all of it chosen', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const items = page.getByRole('group', { name: 'Anything that needs special handling' });
  await items.getByRole('button', { name: 'A piano' }).click();
  await items.getByRole('button', { name: 'Bikes' }).click();
  await expect(items.getByRole('button', { name: 'A piano' })).toHaveAttribute('aria-pressed', 'true');
  await expect(plan(page).locator('.piece--piano')).toHaveCount(1);
  await expect(plan(page).locator('.piece--bike')).toHaveCount(2);
  await expect(plan(page).locator('.load-card')).toContainText('A piano trolley');
  await page.getByRole('group', { name: 'Size of your home' }).getByRole('button', { name: 'Three bedrooms' }).click();
  await plan(page).getByRole('link', { name: 'Ask for a quote for this move' }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=home-removals&size=3-bed&items=piano,bikes$/);
  await expect(page.getByRole('radio', { name: 'Three bedrooms', exact: true })).toBeChecked();
  await page.getByRole('button', { name: 'Continue' }).click();
  // From and to, and when, need answers first: fill them, then check the items arrived.
  await page.getByRole('group', { name: 'Moving from' }).getByLabel('Area or town').fill('Didsbury');
  await page.getByRole('group', { name: 'Moving to' }).getByLabel('Area or town').fill('Sale');
  await page.getByRole('group', { name: /Getting things out/ }).getByRole('checkbox', { name: /None of these/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'Not sure yet' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('checkbox', { name: 'A piano' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Bikes' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Gym equipment' })).not.toBeChecked();
});

test('unknown sizes and items in the address choose nothing', async ({ page }) => {
  await page.goto('/quote/?service=home-removals&size=castle&items=yacht,piano', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Home removals/ })).toBeChecked();
  for (const name of ['Two bedrooms', 'Three bedrooms']) await expect(page.getByRole('radio', { name, exact: true })).not.toBeChecked();
});

test('the keyboard reaches every size, and Enter loads it', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const four = page.getByRole('button', { name: 'Four bedrooms' });
  await four.focus();
  await page.keyboard.press('Enter');
  await expect(four).toHaveAttribute('aria-pressed', 'true');
  await expect(plan(page).locator('.load-card .load-card-title')).toHaveText('Four bedrooms');
});

test('with reduced motion the van is loaded at once (no animation)', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'One bedroom' }).click();
  const animation = await plan(page).locator('.piece').first().evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
  await context.close();
});

test('the drawing keeps its shape at every width and never pushes the page sideways', async ({ page }) => {
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const box = await plan(page).locator('svg.van').first().boundingBox();
    expect(box!.width, `${width}px`).toBeLessThanOrEqual(width);
    expect(box!.width / box!.height).toBeCloseTo(1000 / 420, 1);
  }
});
