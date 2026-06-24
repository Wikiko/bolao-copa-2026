import { expect, test } from '@playwright/test';

test('configuracoes permite alterar valor padrao do palpite', async ({ page }) => {
  await page.goto('/admin/login');
  await page.getByLabel('PIN').fill('1234');
  await page.getByRole('button', { name: 'Entrar' }).click();

  await page.goto('/admin/configuracoes');
  await expect(page.getByRole('heading', { name: 'Configuracoes' })).toBeVisible();

  await page.getByLabel('Valor padrao do palpite').fill('15,00');
  await page.getByRole('button', { name: 'Salvar configuracoes' }).click();

  await expect(page).toHaveURL(/\/admin\/configuracoes\?saved=1$/);
  await expect(page.getByText('Configuracoes salvas.')).toBeVisible();
  await expect(page.getByText('Valor padrao atual: R$ 15,00')).toBeVisible();
});
