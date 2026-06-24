import { expect, test } from '@playwright/test';

test('jogos permite cadastrar jogo com times inline', async ({ page }) => {
  const suffix = Date.now();
  const homeTeam = `Brasil ${suffix}`;
  const awayTeam = `Argentina ${suffix}`;

  await page.goto('/admin/login');
  await page.getByLabel('PIN').fill('1234');
  await page.getByRole('button', { name: 'Entrar' }).click();

  await page.goto('/admin/jogos');
  await page.getByRole('link', { name: 'Novo jogo' }).click();

  await page.locator('input[name="homeTeamMode"][value="new"]').check();
  await page.getByLabel('Nome do novo time mandante').fill(homeTeam);
  await page.getByLabel('Bandeira do novo time mandante').fill('/br.svg');

  await page.locator('input[name="awayTeamMode"][value="new"]').check();
  await page.getByLabel('Nome do novo time visitante').fill(awayTeam);
  await page.getByLabel('Bandeira do novo time visitante').fill('/ar.svg');

  await page.getByLabel('Horario do jogo').fill('2026-06-24T16:00');
  await page.getByLabel('Valor do palpite').fill('25,00');
  await page.getByRole('button', { name: 'Salvar jogo' }).click();

  await expect(page).toHaveURL(/\/admin\/jogos$/);
  const gameCard = page.getByRole('article').filter({ hasText: homeTeam });
  await expect(gameCard.getByText(homeTeam)).toBeVisible();
  await expect(gameCard.getByText(awayTeam)).toBeVisible();
  await expect(gameCard.getByText('R$ 25,00')).toBeVisible();
});
