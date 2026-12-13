import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a página inicial não apresenta violações automáticas das regras WCAG selecionadas', async ({ page }) => {
  await page.goto('/');
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(audit.violations, JSON.stringify(audit.violations, null, 2)).toEqual([]);
});

test('a mensagem de sucesso também é analisada por axe-core', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel(/nome fictício da pessoa destinatária/i).fill('Pessoa Exemplo');
  await page.getByLabel(/chave pix fictícia/i).fill('pessoa@exemplo.test');
  await page.getByLabel(/valor em reais/i).fill('25,50');
  await page.getByRole('button', { name: 'Simular transferência' }).click();
  await expect(page.getByRole('heading', { name: 'Comprovante fictício' })).toBeVisible();
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(audit.violations, JSON.stringify(audit.violations, null, 2)).toEqual([]);
});
