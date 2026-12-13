# Estratégia de qualidade — acessibilidade digital

## Objetivo
Validar uma aplicação **fictícia e local**, representando uma jornada simples de Pix. Não existe integração bancária ou movimentação de valores reais.

## Escopo inicial
- Formulário: rótulos, instruções, identificação de erros, correção e foco.
- Jornada: preenchimento, confirmação fictícia, reinício.
- Navegação: teclado, link para pular conteúdo, estados de foco.
- Automação: Playwright + axe-core com tags WCAG selecionadas.
- Verificação manual: roteiro NVDA + teclado, inicialmente **pendente de execução**.

## Critérios de referência (WCAG)
| Critério | Ideia principal | Evidência planejada |
|---|---|---|
| 1.3.1 — Informação e relações (A) | Campos e rótulos associados | Inspeção do DOM + axe-core |
| 1.4.3 — Contraste mínimo (AA) | Texto com contraste suficiente | axe-core + conferência manual |
| 2.1.1 — Teclado (A) | Funcionalidade por teclado | Playwright + NVDA manual |
| 2.4.1 — Ignorar blocos (A) | Pular conteúdo repetitivo | Playwright |
| 2.4.7 — Foco visível (AA) | Localização do foco | Inspeção manual |
| 3.3.1 — Identificação de erro (A) | Erro em texto ligado ao campo | Playwright + NVDA |
| 3.3.2 — Rótulos ou instruções (A) | Orientações para preenchimento | Inspeção manual |
| 4.1.2 — Nome, função, valor (A) | Componentes comunicáveis às tecnologias assistivas | axe-core + NVDA |

> Esta matriz é uma seleção didática, não um laudo de conformidade completa às WCAG 2.1/2.2.

## Regras de evidência
1. Separar **automatizado** de **manual**.
2. Nunca declarar teste com NVDA/VoiceOver/TalkBack executado sem execução real.
3. Guardar passos, sistema operacional, versão do leitor, navegador, resultado esperado, observado e screenshot/vídeo quando adequado.
4. Ao identificar problema, registrar critério WCAG relacionado e impacto antes de propor correção.

## Fora de escopo
- Aplicações bancárias reais, credenciais ou chaves Pix reais.
- Certificação formal WCAG, dispositivo Apple, Android ou testes de produção.
- Integração com Figma, FigJam, Zeroheight sem necessidade identificada.
