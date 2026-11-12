# Modelo de dados (Firestore)

**Branch:** `docs/modelo-dados` | **Papel:** Tech Lead

Banco: Firestore (coleções e documentos). Login: Firebase Authentication, e-mail e senha.

## Coleções

### clientes
| Campo | Tipo | Observação |
|---|---|---|
| nome | string | obrigatório |
| whatsapp | string | só números com DDD |
| observacoes | string | ex.: pele seca |
| origem | string | `rose` ou `site` |
| status | string | `ativa` ou `novo_contato` |
| consentimentoLgpd | boolean | true quando veio do formulário público |
| criadoEm | timestamp | |

### produtos
| Campo | Tipo | Observação |
|---|---|---|
| nome | string | |
| preco | number | |
| prazoRecompraDias | number | 30, 45 ou 60 |
| ativo | boolean | |

### pedidos
| Campo | Tipo | Observação |
|---|---|---|
| clienteId | string | id do documento em clientes |
| clienteNome | string | cópia do nome, para listar sem nova leitura |
| produtoId | string | id do documento em produtos |
| produtoNome | string | cópia do nome |
| quantidade | number | |
| dataPedido | string | formato AAAA-MM-DD |
| dataLembrete | string | AAAA-MM-DD, dataPedido + prazo do produto |
| lembreteStatus | string | `pendente` ou `atendido` |

O lembrete fica dentro do pedido (dataLembrete e lembreteStatus). Assim o painel faz uma única consulta: pedidos com `lembreteStatus = pendente` e `dataLembrete` até hoje + 7 dias.

## Regras
- Ao salvar o pedido, o app calcula dataLembrete e grava junto.
- Painel: `atrasada` se dataLembrete < hoje, `hoje` se igual, `semana` de hoje+1 até hoje+7. Datas em texto AAAA-MM-DD, sem hora, para evitar erro de fuso.
- Novo pedido da mesma cliente e produto marca o lembrete anterior como `atendido`.
- Consulta do painel usa índice composto (lembreteStatus + dataLembrete), criado pelo link que o Firebase sugere no primeiro erro.

## Regras de segurança (Firestore Rules)
- Leitura e escrita em todas as coleções só com usuária autenticada.
- Exceção: criação (somente create) em `clientes` sem login, apenas se `status == "novo_contato"`, `origem == "site"` e `consentimentoLgpd == true`. Nenhuma leitura pública.
- Produtos da vitrine podem ser fixos no código da página pública, sem leitura pública do banco.

## Dados de teste (fictícios)
8 clientes (Sônia Matos, Marina Costa, Helena Duarte, Patrícia Lima, Juliana Ramos, Carla Souza, Beatriz Nunes, Renata Alves) e 5 produtos, com datas de pedido que gerem 1 atrasada, 3 para hoje e 4 na semana. Criar a usuária Rose pelo console do Firebase.
