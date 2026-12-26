# Butterfly Creative Marketing 2027 — Plataforma Institucional Multipáginas

Site institucional oficial da **Butterfly Creative Marketing** — *Tecnologia, Inteligência Artificial e Marketing Estratégico* (Adelândia, GO · Atendimento em todo o Brasil).

## Arquitetura do Projeto

Base estática multipáginas, sem dependências externas de runtime, pronta para hospedagem direta na Netlify (`publish = "."`):

- `/` (`index.html`) — Página inicial objetiva com 13 seções estratégicas.
- `/butterfly-crm-ai/` — Landing page comercial exclusiva do produto próprio **Butterfly CRM AI** (módulos, vitrine de telas reais, planos configuráveis sem preços fictícios e FAQ específico).
- `/solucoes/*` — 9 páginas individuais com SEO próprio (`consultoria-ia`, `assistentes-virtuais`, `automacao-de-processos`, `desenvolvimento-de-sistemas`, `marketing-digital`, `gestao-de-redes-sociais`, `desenvolvimento-de-sites`, `trafego-pago`, `conteudo-e-audiovisual`).
- `/portfolio/` — Estudos de caso e demonstrações por categoria (Harmony Instituto, Butterfly CRM AI, carrosséis e vídeos preservados).
- `/conteudos/` — Central de Conteúdos com 9 categorias + `modelo-artigo.html` reutilizável.
- `/sobre/` — História, propósito, seção dedicada à fundadora **Eliene Moreira da Silva** e Metodologia Butterfly (6 etapas).
- `/contato/` — Formulário preparado para integração segura com o Butterfly CRM AI + contingência Netlify Forms.
- `/area-do-cliente/`, `/privacidade/`, `/termos/` e `/404.html`.
- `/data/` — Configurações editáveis sem alterar HTML (`site-config.json`, `crm-config.json`, `conteudos.json`).
- `/netlify/functions/lead-capture.js` — Função serverless pronta para integração segura com o CRM via variáveis de ambiente (`CRM_API_URL`, `CRM_API_TOKEN`).
- `style.css` / `style.min.css` e `main.js` / `main.min.js`.

## Como Ativar Integrações e Materiais Futuros

1. **Telas reais do Butterfly CRM AI:** Coloque os arquivos WebP/MP4 em `/assets/crm/` e marque `"available": true` em `/data/crm-config.json`.
2. **Preços oficiais do CRM:** Atualize `"plans"` e `"pricingStatus"` em `/data/crm-config.json`.
3. **Fotografia da fundadora:** Salve `/assets/equipe/eliene-moreira.webp` e marque `"photoAvailable": true` em `/data/site-config.json`.
4. **URL da Área do Cliente:** Defina `"confirmed": true` e `"externalUrl"` em `/data/site-config.json`.
5. **Integração com API do Butterfly CRM AI:** Configure `CRM_API_URL` e `CRM_API_TOKEN` nas variáveis de ambiente da Netlify e marque `"crmIntegration.enabled": true` em `/data/site-config.json`.
6. **Publicação de novos artigos:** Duplique `/conteudos/modelo-artigo.html`, publique a página e adicione o item em `/data/conteudos.json` e `/sitemap.xml`.

## Publicação e Reversão Segura

- Branch de homologação: `feat/butterfly-2027`
- Tag de backup da versão anterior em produção: `backup-pre-2027`
- Para reverter produção caso necessário: `git checkout main && git reset --hard backup-pre-2027 && git push --force-with-lease origin main`
