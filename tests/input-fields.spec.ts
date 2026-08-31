import { test, expect } from '@playwright/test';

test.beforeEach( async({page}) => {
  await page.goto('/')
})

test('Update pet type', async ({page}) => {
  await expect(page.locator('.title')).toHaveText('Welcome to Petclinic')
  // Select the PET TYPES menu item in the navigation bar
  await page.locator('[title="pettypes"]').click()

  // Add assertion of the "Pet Types" text displayed above the table with the list of pet types
  await expect(page.locator('h2')).toHaveText('Pet Types')

  // Click on "Edit" button for the "cat" pet type
  const tableRowByPet = page.getByRole('row', {name:'cat'})
  await tableRowByPet.locator('td').locator('button').first().click()

  // Add assertion of the "Edit Pet Type" text displayed
  await expect(page.locator('h2')).toHaveText('Edit Pet Type')

  // Change the pet type name from "cat" to "rabbit" and click "Update" button
  await page.waitForTimeout(3000)
  await page.locator('input[name="name"]').fill('rabbit');
  await page.locator('button[type="submit"]').click();

  // Add the assertion that thae first pet type in the list of types has a value "rabbit" 
  await page.waitForLoadState()
  await expect(page.locator('input[name="pettype_name"]').first()).toHaveValue('rabbit');

  // Click on "Edit" button for the same "rabbit" pet type
  const tableRowByPetCat = page.getByRole('row', {name:'rabbit'})
  await tableRowByPetCat.locator('td').locator('button').first().click()

  // Change the pet type name back from "rabbit" to "cat" and click "Update" button
  await page.waitForTimeout(3000)
  await page.locator('input[name="name"]').fill('cat');
  await page.locator('button[type="submit"]').click();

  // Add the assertion that the first pet type in the list of names has a value "cat" 
  await page.waitForLoadState()
  await expect(page.locator('input[name="pettype_name"]').first()).toHaveValue('cat');
});