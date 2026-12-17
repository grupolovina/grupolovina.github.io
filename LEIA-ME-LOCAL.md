# Grupo Lovina — código com mídias locais

As 41 mídias originais estão em `public/media`: fotos WebP, logos SVG, vídeo MP4 e música MP3. Os arquivos já estão otimizados (cerca de 4,34 MB no total), sem nova perda de qualidade. Os arquivos `.asset.json` deste ZIP apontam para `/media/`, não para a nuvem. As fotos de pratos continuam exibindo “Em breve”, conforme solicitado; as ilustrações antigas estão incluídas apenas como arquivos de origem e não são exibidas.

## Abrir no Windows / VS Code
1. Extraia o ZIP inteiro e abra a pasta `grupolovina-site` no VS Code.
2. Instale Node.js LTS atualizado, se necessário.
3. No terminal PowerShell, rode:

```powershell
Copy-Item .env.example .env
npm install --legacy-peer-deps
npm run dev
```

4. Abra o endereço Local mostrado pelo terminal (normalmente http://localhost:8080).
5. Para encerrar, pressione Ctrl+C. Não use Live Server.

Não é necessário configurar LOVABLE_PREVIEW_HOST. Se houver outra execução do site, encerre-a antes.

## O que ainda precisa de internet
A instalação inicial baixa dependências. As mídias locais não precisam da Lovable para carregar. Isso não transforma todos os serviços em serviços offline: Google Drive, mapas, WhatsApp, redes sociais e fontes externas continuam online. O painel administrativo, dados e uploads continuam dependendo dos serviços existentes e de configuração autorizada; não há senha privada nem cópia do banco de dados neste ZIP.

Esta é uma cópia independente para uso local; o site publicado continua usando as mídias na nuvem.
