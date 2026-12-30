# Como abrir o site no VS Code (Windows)

Esta cópia já contém as imagens, os logotipos, o vídeo e a música dentro da pasta `public/media`. As mídias não dependem mais dos servidores da Lovable.

## 1. Instale o Node.js

Se ainda não tiver, instale a versão LTS em https://nodejs.org/ e reinicie o VS Code.

## 2. Abra a pasta no VS Code

Extraia o ZIP em uma pasta nova e abra essa pasta no VS Code. Não abra os arquivos com Live Server: ele não executa este projeto.

## 3. Rode os comandos no terminal

Abra o terminal do VS Code (`Ctrl + '`) e execute, um comando por vez:

```powershell
Copy-Item .env.example .env
npm install --legacy-peer-deps
npm run dev
```

Depois, abra no navegador o endereço mostrado no terminal, normalmente:

```text
http://localhost:8080/
```

Para parar o site, volte ao terminal e pressione `Ctrl + C`.

## Observações

- Se a porta 8080 estiver ocupada, use o endereço alternativo que o terminal mostrar.
- Google Drive, mapas, WhatsApp, fontes e outros serviços externos continuam precisando de internet.
- O painel `/admin` depende de configurações online e não é necessário para visualizar o site.
- Se as imagens não aparecerem, confirme que você abriu o endereço `http://localhost...` mostrado pelo `npm run dev`, e não um arquivo HTML pelo Live Server.
