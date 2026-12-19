# Butterfly Creative Marketing — Plataforma Digital

Site oficial da **Butterfly Creative Marketing** (Consultoria de Inteligência Artificial e Marketing Digital — Adelândia, GO, com atendimento em todo o Brasil).

**URL de produção:** https://butterflycreativemk.netlify.app/

## Arquitetura do Projeto

Base estática leve, responsiva (mobile-first), sem dependências externas de JavaScript e sem etapa obrigatória de build na Netlify:

- `index.html` — Página principal com posicionamento de Consultoria de IA e Marketing Digital, 8 serviços estruturados, simulador ilustrativo de IA, portfólio separado (Projetos Reais vs. Demonstrações), FAQ e formulário nativo (Netlify Forms).
- `style.css` — Design System modular (`Playfair Display` + `Plus Jakarta Sans`, paleta Roxo, Azul Royal, Azul Claro, Laranja, Branco/Off-White e Roxo-Noite).
- `main.js` — Scripts modulares isolados (menu drawer mobile, carrossel acessível, simulador de IA, filtros de serviço, carregamento de vídeos sob demanda, validação/envio do formulário e leitor de `conteudos.json`).
- `conteudos/index.html` e `conteudos.json` — Central de Conteúdo e Autoridade preparada para publicações futuras.
- `404.html` — Página de erro alinhada ao Design System.
- `netlify.toml`, `robots.txt`, `sitemap.xml` — Configurações de segurança, cache e indexação SEO.
- Ativos preservados: `hero-fundo.webp`, `borboleta.webp`, `carrossel-1..7.webp`, `abertura-logo.mp4`, `transformacao.mp4`, `ugc.mp4`, `misterio.mp4`, `poster-*.jpg`, `og-image.jpg`, `favicon.svg`.

## Como Publicar na Netlify

1. Faça merge da branch `feat/evolucao-digital` na branch `main` (ou faça deploy preview direto pela branch na Netlify).
2. A Netlify lê automaticamente o `netlify.toml` (`publish = "."`, sem comando de build).
3. No painel da Netlify, habilite **Forms** (detecção automática de formulários) para receber os envios de `avaliacao-butterfly` e configure notificação por e-mail ou webhook se desejar.

## Manutenção Rápida

- **Contatos oficiais:** Número WhatsApp/Telefone (`5564992081180` / `(64) 99208-1180`) em `index.html`, `conteudos/index.html`, `404.html` e constante `WHATSAPP_NUMBER` em `main.js`. Instagram: `@butterflycreativemk`.
- **Publicar novos artigos:** Adicione objetos reais ao array `"artigos"` em `conteudos.json` com os campos `titulo`, `categoria`, `data`, `resumo` e `url`. Eles serão renderizados automaticamente na Home e em `/conteudos/`.
- **Adicionar novos projetos reais no Portfólio:** Duplique o bloco `<article class="real-case-card">` dentro da subseção **Projetos Reais** em `index.html`.
- **Domínio próprio futuro:** Ao migrar para domínio próprio, atualize a URL em `index.html` (`canonical`, `og:url`, `og:image` e JSON-LD), `conteudos/index.html`, `sitemap.xml` e `robots.txt`.
