# MSTATS: site e portfólio

Site pessoal de tatuagem e arte. O conteúdo vem do Sanity; o código fica aqui.

## Como as peças se ligam

| Peça                | Para que serve                                        |
| ------------------- | ----------------------------------------------------- |
| Sanity (`ihq35zuq`) | Guarda os textos, fotos, cores e fontes               |
| `mstats-sanity-cms` | Código do painel onde o conteúdo é editado            |
| Este repositório    | Código do site, que busca o conteúdo e monta a página |
| Cloudflare          | Publica o site a cada envio ao ramo `main`            |

## Onde mudar cada coisa

| O quê                                  | Onde                   |
| -------------------------------------- | ---------------------- |
| Textos, cores e fontes                 | Painel do Sanity       |
| Ajustes fixos, domínio, Google e Umami | `src/config/site.ts`   |
| Ordem das seções da página inicial     | `src/routes/index.tsx` |
| Cada seção (header, abertura...)       | `src/components/`      |
| Visual (ajustes rápidos no começo)     | `src/styles.css`       |
| O que o site busca no Sanity           | `src/lib/queries.ts`   |

## Antes do lançamento

- [ ] Preencher `SITE_URL` e mudar `SITE_PUBLISHED` para `true` em `src/config/site.ts`
- [ ] Preencher os dados do Umami em `src/config/site.ts`
- [ ] Revisar o SEO e as prévias de link

## Comandos (opcional, para testar no computador)

```
bun install      # instala as peças
bun run dev      # abre o site no computador
bun run test     # roda os testes automáticos
bun run build    # gera a versão final (a Cloudflare faz isso sozinha)
```
