# Projeto APIs

Coleção de dez referências de projetos que utilizam APIs, com temas de jogos, Pokémon, RPG, cartas e anime. A página inicial é gerada a partir da tabela em `projetos_github_com_apis.md` e permite buscar por projeto, tecnologia ou API e filtrar por tema.

Os diretórios existentes contêm os projetos de referência. A publicação da raiz é um catálogo com links para os autores originais; cada aplicação possui instalação, dependências e eventuais credenciais próprias. Os filtros funcionam no navegador, sem serviços externos, e os cartões também estão disponíveis sem JavaScript.

## Executar

Requer Node.js e npm. Na raiz deste repositório:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Abra `http://127.0.0.1:4173`. O build copia apenas os arquivos da página e a pesquisa para `dist`, sem instalar ou compilar os dez projetos de referência. Para atualizar os cartões, edite a tabela inicial do Markdown e execute o build novamente.

## Vercel

Importe `Jukamargo/projeto-apis`, branch `main`, **Framework Preset Other** e **Root Directory na raiz** (campo vazio ou `.`). O `vercel.json` define instalação `npm ci`, build `npm run build` e saída `dist`.

A raiz anteriormente continha somente pastas e Markdown, sem uma página inicial publicável. O build agora gera `dist/index.html`, estilos e JavaScript. Após o push, acompanhe o deployment pela integração GitHub/Vercel. Se necessário, confirme o Root Directory e faça um redeploy no painel.
