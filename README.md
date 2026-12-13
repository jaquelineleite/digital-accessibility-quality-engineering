# Digital Accessibility Quality Engineering

Laboratório de **Quality Assurance em acessibilidade digital**, com contexto fictício de transferência Pix. O projeto existe para estudar critérios WCAG, estruturar testes automatizados e manuais e produzir evidências rastreáveis.

**Nenhuma transação real é realizada. Não utilize dados bancários ou chaves Pix reais.**

## Objetivo e limites

Este repositório é **independente** de projetos anteriores. Não implementa uma instituição financeira, não se conecta ao Pix e não declara certificação de conformidade WCAG. A aplicação local é apenas um alvo controlado de testes.

## Tecnologias
- HTML semântico, CSS e JavaScript (aplicação local de demonstração)
- Playwright + TypeScript (testes web)
- axe-core integrado ao Playwright (auditoria automatizada)
- WCAG 2.1/2.2 (referência de critérios)
- NVDA (roteiro manual ainda não executado)
- GitHub Actions (workflow de testes e relatórios)

## Estrutura

```text
public/              interface fictícia de Pix
src/app.js           validação de formulário e feedback
server.mjs           servidor local sem dependências de produção
tests/               testes Playwright e axe-core
docs/strategy.md     estratégia e matriz WCAG selecionada
docs/nvda-checklist.md  roteiro manual (pendente)
.github/workflows/   Quality Gate
```

## Como executar

Pré-requisitos: Node.js 22 e npm.

```bash
npm ci
npx playwright install chromium
npm test
```

Interface local para exploração manual:

```bash
npm run dev
# abra http://127.0.0.1:4173
```

Somente acessibilidade automatizada:

```bash
npm run test:a11y
```

## Estratégia de testes

1. Verificação automática das regras WCAG suportadas pelo axe-core nas telas inicial e de confirmação.
2. Testes funcionais de teclado, identificação de erros, foco e jornada fictícia.
3. Verificação **manual** futura com NVDA em Windows, documentada separadamente.
4. Priorização baseada em impacto para pessoas usuárias e risco de regressão.

O axe-core não substitui avaliação manual. Uma execução sem violações automatizadas **não** significa conformidade completa com WCAG.

## Evidências

- Windows e Chromium: `npm run test:a11y` concluiu com **2 testes aprovados** em 5,8 segundos na execução gravada do laboratório.
- Checagem manual por teclado: o foco visível passou pelo formulário, pelo botão de simulação e chegou ao comprovante.
- A execução com NVDA e a execução no GitHub Actions permanecem pendentes.
