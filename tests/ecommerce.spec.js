import { test, expect } from '@playwright/test';

test('E2E ecommerce', async ({ page }) => {

  await page.goto('https://automationexercise.com');
  if(await page.getByRole('button',{name:'Consent'})){
await page.getByRole('button',{name:'Consent'}).click();
  }
   await page.getByRole('link', { name: ' Signup / Login' }).click();
    
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('ali1996@gmail.com');
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('ali1996');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: '(5) H&M' }).click();
  await page.getByRole('link', { name: ' View Product' }).first().click();
  await page.getByRole('button', { name: ' Add to cart' }).click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();

  await page.locator('//a[normalize-space()="Men"]').click();
  await page.locator('//a[normalize-space()="Tshirts"]').click();

  await page.locator('#header').getByRole('listitem').filter({ hasText: 'Cart' }).click();

  await page.getByText('Proceed To Checkout').click();
  await page.getByText('Your delivery address Mr.').click();
  await page.getByText('Your billing address Mr. Test').click();
  await page.getByRole('link', { name: 'Place Order' }).click();
  await page.locator('input[name="name_on_card"]').click();
  await page.locator('input[name="name_on_card"]').fill('Test Name');
  await page.locator('input[name="card_number"]').click();
  await page.locator('input[name="card_number"]').fill('3444444444444');
  await page.getByRole('textbox', { name: 'ex.' }).click();
  await page.getByRole('textbox', { name: 'ex.' }).fill('311');
  await page.getByRole('textbox', { name: 'MM' }).click();
  await page.getByRole('textbox', { name: 'MM' }).fill('12');
  await page.getByRole('textbox', { name: 'YYYY' }).click();
  await page.getByRole('textbox', { name: 'YYYY' }).fill('2027');
  await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
  await page.getByText('Order Placed!').click();
await page.screenshot({ path: 'orderPlaced.png' });
  await page.getByRole('link', { name: 'Continue' }).click();
  await page.getByRole('link', { name: ' Logout' }).click();
});