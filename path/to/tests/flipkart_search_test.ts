import { test, expect } from '@playwright/test';

test('Flipkart search for Iphone 17', async ({ page }) => {
  // Step 1: Launch Chrome and navigate to Flipkart
  await page.goto('https://flipkart.com');
  await expect(page).toHaveURL('https://flipkart.com');

  // Step 2: Enter "Iphone 17" in the search bar and click enter
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('Iphone 17');
  await page.keyboard.press('Enter');

  // Step 3: Click on the first non-sponsored item
  await page.getByRole('link', { name: 'Bestseller Apple iPhone 17 (' }).click();

  // Step 4: Click on the add cart icon button on the product detail page
  // Assuming there is a locator for the add to cart button, replace with actual locator
  // await page.getByRole('button', { name: 'Add to Cart' }).click();
  // await expect(page).toHaveText('Iphone 17 added to cart');
});
