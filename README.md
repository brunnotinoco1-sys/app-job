# Wendell Job (app-job)

Monorepo com backend (Node + Express) e app móvel (Expo React Native).

Principais comandos

- Instalar dependências (raiz):
  - yarn install

- Rodar backend (local):
  - cd packages/backend
  - yarn install
  - yarn start

- Rodar mobile (desenvolvimento Expo):
  - cd packages/mobile
  - yarn install
  - expo start

APK (debug) via Expo/EAS
- Veja packages/mobile/README.md para instruções com EAS (recomendado).

Segurança
- Este projeto inclui um modo demo: todas as requisições autenticadas usam o header x-demo-pin: "1234" (inseguro — só para demo).
