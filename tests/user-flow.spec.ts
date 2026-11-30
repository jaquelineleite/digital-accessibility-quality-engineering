import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => { await page.goto('/'); });

test('o primeiro Tab alcança o link para pular ao conteúdo', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
});

test('erro de campo obrigatório é associado ao campo e recebe foco', async ({ page }) => {
  await page.getByRole('button', { name: 'Simular transferência' }).click();
  const nome = page.getByLabel(/nome fictício da pessoa destinatária/i);
  await expect(nome).toHaveAttribute('aria-invalid', 'true');
  await expect(nome).toBeFocused();
  await expect(page.locator('#nome-erro')).toContainText('Informe um nome');
});

test('permite uma simulação fictícia e o retorno ao formulário', async ({ page }) => {
  await page.getByLabel(/nome fictício da pessoa destinatária/i).fill('Pessoa Exemplo');
  await page.getByLabel(/chave pix fictícia/i).fill('pessoa@exemplo.test');
  await page.getByLabel(/valor em reais/i).fill('25,50');
  await page.getByRole('button', { name: 'Simular transferência' }).click();
  await expect(page.getByRole('heading', { name: 'Comprovante fictício' })).toBeVisible();
  await expect(page.locator('#resultado-resumo')).toContainText('R$ 25,50');
  await page.getByRole('button', { name: 'Nova simulação' }).click();
  await expect(page.getByLabel(/nome fictício da pessoa destinatária/i)).toBeFocused();
});
