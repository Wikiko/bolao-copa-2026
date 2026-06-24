import { expect, test } from '@playwright/test';

test('pagina inicial carrega com CSS basico', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Palpites da Copa de 2026' })).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('font-family', /Arial/);
});

test('admin exige login e aceita PIN valido', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login$/);

  await page.getByLabel('PIN').fill('1234');
  await page.getByRole('button', { name: 'Entrar' }).click();

  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole('heading', { name: 'Admin do Bolao' })).toBeVisible();
});
