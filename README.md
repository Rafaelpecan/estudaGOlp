# EstudaGO — LP + Policy Pack (v1)

Este pacote foi criado para você editar no VS Code e publicar rápido (sem build) **ou** integrar a LP no seu projeto React/Next.

## O que vem aqui

### 1) Site estático (sem build)
- `web/index.html` → Landing page (Tailwind CDN)
- `web/privacy-policy.html` → Política de Privacidade (HTML)
- `web/terms.html` → Termos de Uso (HTML)
- `web/styles/policy.css` → Estilos das páginas legais

✅ Você consegue publicar isso em qualquer hosting estático (Firebase Hosting, Netlify, Vercel, GitHub Pages etc.).

### 2) Textos em Markdown (fácil de revisar)
- `legal/privacy-policy.md`
- `legal/terms.md`

### 3) Componente React (para integrar no seu app/site)
- `react/LandingPageEstudaGO.jsx`


## Como usar (modo mais simples)
1. Abra a pasta `web/` no VS Code.
2. Edite os links e textos:
   - `index.html` (links das lojas e prints)
   - `privacy-policy.html` e `terms.html` (substituir campos em **[colchetes]**)
3. Publique a pasta `web/` em um hosting.

## Campos obrigatórios para revisar
Procure por:
- `[NOME DA EMPRESA / PESSOA]`
- `[CNPJ/CPF]`
- `[EMAIL]` / `[EMAIL DE PRIVACIDADE]`
- `[CIDADE/UF]`

## Recomendação prática para Google Play
- Use a URL pública de `privacy-policy.html` no Play Console.
- Se o app tem criação de conta, inclua no app um caminho de **exclusão de conta** (ex.: Configurações → Conta → Excluir).

## Observações
- Este pack é um template: ajuste para ficar 100% fiel ao que o app coleta/compartilha (Firebase Auth/Firestore/Analytics/Crashlytics/FCM etc.).
- Se quiser, eu adapto a policy para bater 1:1 com o seu Data Safety.

Atualizado em 13/02/2026
