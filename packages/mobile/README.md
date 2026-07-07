# Mobile README (packages/mobile)

Instruções rápidas

1) Instalar dependências
   - cd packages/mobile
   - yarn install

2) Rodar em desenvolvimento (Expo):
   - expo start
   - Use Expo Go no celular ou emulador

Observações sobre API_URL
- Por padrão App usa API_URL=http://10.0.2.2:4000 (Android emulator). Para testar em dispositivo, ajuste a variável de ambiente ou altere src/api.js para apontar para o endereço da sua máquina (ex: http://192.168.1.10:4000).

Gerar APK (debug) com EAS
- Recomendo usar EAS Build (Expo). Comandos básicos:
  - npm install -g eas-cli
  - eas login
  - eas build -p android --profile preview
  - eas build --platform android

Para release assinado será necessário keystore (EAS pode gerenciar automaticamente).
