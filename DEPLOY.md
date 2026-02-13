# Deploy da Landing Page (EstudaGO)

## 1) Preview local

```bash
node serve-web.mjs
```

Acesse: `http://localhost:4173`

## 2) Pendencias antes de publicar em producao

- Atualizar links que estao em `href="#"` em `web/index.html`:
  - Google Play
  - App Store
  - Suporte
  - Contato
- Substituir placeholders legais em `web/privacy-policy.html` e `web/terms.html`:
  - `[NOME DA EMPRESA / PESSOA]`
  - `[CNPJ/CPF]`
  - `[EMAIL]` / `[EMAIL DE PRIVACIDADE]`
  - `[CIDADE/UF]`
- Revisar textos marcados como template no `web/index.html`.

## 3) Publicacao rapida (sem build)

Suba **somente** o conteudo da pasta `web/` em um hosting estatico (Netlify, Vercel, Firebase Hosting, GitHub Pages).

Estrutura minima esperada no deploy:

- `index.html`
- `privacy-policy.html`
- `terms.html`
- `styles/policy.css`
