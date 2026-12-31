# Homebrew tap de Fellipe Utaka

## Bocchi

Bocchi é um app de transcrição local de áudio e vídeo. A prévia exige um Mac com Apple Silicon e macOS 27.2.1 ou posterior.

```sh
brew install --cask fellipeutaka/tap/bocchi
```

O Homebrew instala o FFmpeg e o FFplay quando necessário. Dentro do app, escolha um modelo de transcrição ou indique um arquivo compatível que você já tenha.

A prévia tem assinatura ad hoc e está sem notarização da Apple. Se o macOS bloquear a abertura, feche o aviso e use **Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim**. Consulte as [instruções da Apple](https://support.apple.com/pt-br/102445).

Para atualizar, use `brew upgrade --cask fellipeutaka/tap/bocchi`. A biblioteca e os modelos ficam na pasta de dados do Bocchi.
