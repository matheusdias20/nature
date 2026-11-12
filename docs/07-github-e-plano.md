# GitHub e plano até 02/12/2026

## Fluxo de Git (trabalho individual)
`main` guarda o MVP consolidado. `develop` integra e testa. Cada entrega tem a sua branch.

### Uma vez só
1. Criar o repositório `nature` no GitHub (README, .gitignore Node).
2. Clonar: `git clone <url> && cd nature`
3. Criar a develop: `git checkout -b develop && git push -u origin develop`
4. Colocar a pasta `docs/` no repositório.

### Para cada entrega
```
git checkout develop && git pull
git checkout -b docs/prd-po
git add docs/02-prd.md
git commit -m "docs: adiciona PRD de uma pagina"
git push -u origin docs/prd-po
```
No GitHub: Pull Request com base `develop` e compare `docs/prd-po`, revisar e fazer merge.

### Branches
| Branch | Arquivo |
|---|---|
| `docs/ficha-organizacao` | 01-ficha-organizacao.md |
| `docs/prd-po` | 02-prd.md |
| `docs/modelo-dados` | 03-modelo-de-dados.md |
| `docs/qa-privacy` | 04-qa-privacidade.md |
| `docs/prompt-mestre` | 05-prompt-mestre-v1.md |
| `docs/prompt-log-matheus` | 06-prompt-log-matheus.md |
| `docs/wireframe-ux` | prints das telas do canvas (Main, Painel, Pedido) |

Código do app: branches `feat/<nome>` (ex.: `feat/painel`), sempre para `develop`.
Ao final, PR de `develop` para `main`.

## Cronograma
| Período | Foco | Entrega |
|---|---|---|
| 11 a 13/11 | Fechar planejamento, stack e escopo | Docs revisados |
| 14 a 17/11 | Repositório, docs no GitHub, **prompt mestre e wireframe prontos** | PRs de docs |
| 16 a 18/11 | Gerar imagens (prompt base, produtos primeiro) | Pasta de imagens |
| 18 a 21/11 | Etapa 1 e 2: projeto, Firebase, seed, página pública | Site público |
| 22 a 25/11 | Etapa 3 a 5: login, painel, clientes, pedidos, lembretes | Fluxo principal |
| 26 a 28/11 | Mensagem de WhatsApp, QA, privacidade, ajustes | MVP testado |
| 29/11 a 01/12 | Deploy na Vercel, ensaio do pitch, Prompt Log final | Link publicado |
| 02/12 | Pitch e demonstração | |

## Roteiro do pitch (3 a 5 minutos)
1. Rose e o caderno: o problema.
2. Abrir o painel e responder "Para quem ligar hoje?" em 10 segundos.
3. Registrar um pedido e mostrar o lembrete criado sozinho.
4. Mensagem pronta e botão de WhatsApp.
5. Página pública captando uma nova cliente que cai na lista.
6. Como usei IA (Prompt Log) e o cuidado com privacidade.

## Imagens
Prompt base de estilo (usar em todas): "fotografia editorial de cosmético natural, luz suave de janela, fundo creme, tons verde sálvia e terracota, sombras suaves, sem texto, sem logotipo, alta resolução". Começar pelos 6 produtos, depois composições, texturas, Rose, clientes e mãos. Marcar como imagens ilustrativas geradas por IA.
