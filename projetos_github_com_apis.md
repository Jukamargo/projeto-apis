# 🎮 10 projetos no GitHub que utilizam APIs

Selecionei projetos que vão além de simples páginas de consulta. A lista prioriza aplicações com ideias interessantes, boa integração com APIs, diferentes frameworks/arquiteturas e potencial para servir de inspiração para projetos de portfólio.

> **Observação:** as tecnologias e APIs abaixo foram identificadas a partir dos README/repositórios consultados. Alguns projetos usam APIs externas junto com APIs/backends próprios.

## Tabela de projetos

| # | Projeto | GitHub | Ideia / diferencial | Framework / stack principal | API(s) consumida(s) | Nível sugerido |
|---|---|---|---|---|---|---|
| 1 | 🎯 **Gameo** | [victoria-lo/Gameo](https://github.com/victoria-lo/Gameo) | Sistema de recomendação de jogos que usa avaliações para gerar recomendações personalizadas. | **React**, Python/Flask, PyTorch, MongoDB | **Twitch API**, **RAWG API**, Firebase Authentication | ⭐⭐⭐⭐⭐ |
| 2 | ⚡ **Pokegames** | [radespratama/pokegames](https://github.com/radespratama/pokegames) | Mini-RPG de Pokémon com exploração, captura e batalhas; possui planos para PvP e times 3v3. | **React + Vite + TypeScript**, Emotion | **PokéAPI** | ⭐⭐⭐⭐ |
| 3 | 🃏 **MTG Deck Forge** | [AleBL/magic-the-gathering-deckforge](https://github.com/AleBL/magic-the-gathering-deckforge) | Pesquisa cartas de Magic, permite montar/organizar decks e trocar artes/edições das cartas. | **React 19 + TypeScript + Electron + Vite + Tailwind** | **Scryfall API** | ⭐⭐⭐⭐⭐ |
| 4 | 🧙 **D&D Combat Tracker** | [yohannjouanneau/dnd-combat-tracker](https://github.com/yohannjouanneau/dnd-combat-tracker) | Gerenciador de combates/campanhas de D&D com canvas, sincronização e dados de criaturas. | **React 19 + TypeScript + Vite + Tailwind** | **D&D 5e SRD GraphQL API**, Google Identity Services | ⭐⭐⭐⭐⭐ |
| 5 | 🎮 **Game Store Monorepo** | [nphivu414/game-store-monorepo-app](https://github.com/nphivu414/game-store-monorepo-app) | Plataforma web/mobile para descobrir centenas de milhares de jogos, com arquitetura full-stack e GraphQL. | **React, React Native, Next.js, NestJS, TypeScript, GraphQL, AWS Lambda** | **RAWG Video Games Database API** | ⭐⭐⭐⭐⭐ |
| 6 | 🕹️ **Video Games on RAWG** | [theDavidBarton/video-games-on-RAWG-react-app](https://github.com/theDavidBarton/video-games-on-RAWG-react-app) | Catálogo de jogos com busca, autocomplete e tentativa de encontrar versões antigas jogáveis. | **React + Express** | **RAWG API**, **Archive.org Search API** e integrações com OldGameShelf/SNESNow | ⭐⭐⭐⭐ |
| 7 | 📱 **GameHub Mobile** | [natsalete/GameHub](https://github.com/natsalete/GameHub) | Aplicativo mobile para descobrir jogos, pesquisar, favoritar e consultar detalhes. | **React Native + TypeScript** | **RAWG API** | ⭐⭐⭐⭐ |
| 8 | 🎴 **Pokémon Team Builder** | [asjuanguilherme/pokemon-team-builder](https://github.com/asjuanguilherme/pokemon-team-builder) | Montador de equipes de 6 Pokémon com armazenamento dos times em um backend próprio. | **React + TypeScript**, Node.js/Express no backend | **PokéAPI** + **API própria de times** | ⭐⭐⭐⭐ |
| 9 | 🐉 **Open5e** | [open5e/open5e](https://github.com/open5e/open5e) | Wiki/banco de conteúdo de D&D 5e, permitindo pesquisar e navegar por monstros, classes e outros recursos. | **Nuxt 3 + Vue 3** | **Open5e API** | ⭐⭐⭐⭐ |
| 10 | 🎌 **Animex** | [tirthajyoti-ghosh/Animex](https://github.com/tirthajyoti-ghosh/Animex) | Plataforma de descoberta de animes com visual inspirado em serviços de streaming, pesquisa e páginas de detalhes. | **React + Redux** | **Jikan API (MyAnimeList)** | ⭐⭐⭐ |

## 🔎 Detalhes dos projetos

### 1. 🎯 Gameo — recomendação de jogos

**Link:** https://github.com/victoria-lo/Gameo

Um dos projetos mais interessantes da lista porque não é apenas um catálogo. O **Gameo** funciona como um mecanismo de recomendação: os usuários avaliam jogos de 1 a 10 e essas avaliações são utilizadas pelo sistema para gerar recomendações.

**Tecnologias:**
- ReactJS
- Python
- Flask
- PyTorch
- MongoDB

**APIs:**
- Twitch API — jogos novos e em alta
- RAWG API — informações detalhadas dos jogos
- Firebase Authentication — autenticação

**Por que estudar:** combina frontend, backend, APIs, banco de dados e machine learning.

---

### 2. ⚡ Pokegames — mini-RPG

**Link:** https://github.com/radespratama/pokegames

Aqui a API não é apenas usada para preencher cards. O projeto transforma os dados da PokéAPI em um pequeno jogo com **exploração, captura e batalhas**.

O README também apresenta recursos como PvP, contas/cloud save e batalhas 3v3 como parte da evolução do projeto.

**Tecnologias:**
- React
- TypeScript
- Vite
- Emotion

**API:**
- PokéAPI

**Por que estudar:** mostra como dados de uma API podem alimentar uma lógica de jogo real.

---

### 3. 🃏 MTG Deck Forge

**Link:** https://github.com/AleBL/magic-the-gathering-deckforge

Projeto para **Magic: The Gathering** que utiliza a Scryfall API para pesquisar cartas e montar decks.

Possui recursos para:
- pesquisa avançada;
- filtros;
- seleção de edições;
- seleção de artes;
- criação e organização de decks;
- importação/exportação;
- armazenamento local.

**Tecnologias:**
- React 19
- TypeScript
- Electron
- Vite
- Tailwind CSS

**API:**
- Scryfall API

**Por que estudar:** é um ótimo exemplo de aplicação que transforma uma API de dados em uma ferramenta completa.

---

### 4. 🧙 D&D Combat Tracker

**Link:** https://github.com/yohannjouanneau/dnd-combat-tracker

Uma ferramenta para mestres de RPG acompanharem combates e campanhas.

O projeto utiliza:
- canvas para mapas/campanhas;
- sincronização em tempo real;
- armazenamento local;
- autenticação;
- Markdown;
- dados de D&D.

**Tecnologias:**
- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Flow
- PeerJS

**APIs:**
- D&D 5e SRD GraphQL API
- Google Identity Services

**Por que estudar:** excelente exemplo de aplicação que mistura API, autenticação, estado, canvas e comunicação em tempo real.

---

### 5. 🎮 Game Store Monorepo

**Link:** https://github.com/nphivu414/game-store-monorepo-app

Projeto mais avançado da lista.

A aplicação permite descobrir mais de **500 mil jogos** usando a RAWG API e possui versões web e mobile.

**Tecnologias:**
- React
- React Native
- Next.js
- NestJS
- TypeScript
- GraphQL
- AWS Lambda
- Tailwind
- Nx

**API:**
- RAWG Video Games Database API

**Por que estudar:** ótimo para entender uma arquitetura full-stack e monorepo.

---

### 6. 🕹️ Video Games on RAWG

**Link:** https://github.com/theDavidBarton/video-games-on-RAWG-react-app

Um projeto diferente porque tenta conectar informações modernas de jogos com fontes de jogos antigos.

Além da RAWG, utiliza a API de pesquisa do Archive.org e possui integrações para procurar versões antigas de jogos.

**Tecnologias:**
- React
- Express
- JavaScript

**APIs:**
- RAWG API
- Archive.org Search API
- integrações com OldGameShelf
- integrações com SNESNow

**Por que estudar:** demonstra como combinar diferentes fontes para construir uma experiência única.

---

### 7. 📱 GameHub Mobile

**Link:** https://github.com/natsalete/GameHub

Um catálogo de jogos desenvolvido para dispositivos móveis.

Possui:
- jogos populares;
- pesquisa;
- scroll infinito;
- favoritos;
- detalhes;
- screenshots;
- gêneros;
- plataformas;
- dark mode.

**Tecnologias:**
- React Native
- TypeScript
- React Navigation
- Context API
- AsyncStorage
- Axios

**API:**
- RAWG API

**Por que estudar:** ótimo se você quiser levar projetos de API para o mobile.

---

### 8. 🎴 Pokémon Team Builder

**Link:** https://github.com/asjuanguilherme/pokemon-team-builder

O diferencial é que o projeto possui **duas fontes de dados**.

A PokéAPI fornece os Pokémon e um backend próprio armazena os times criados pelo usuário.

Cada equipe pode ter até 6 Pokémon e um título.

**Frontend:**
- React
- TypeScript
- Axios
- Styled Components

**Backend:**
- Node.js
- Express

**APIs:**
- PokéAPI
- API própria de equipes

**Por que estudar:** excelente exemplo de integração entre API externa e backend próprio.

---

### 9. 🐉 Open5e

**Link:** https://github.com/open5e/open5e

O Open5e é uma aplicação voltada para conteúdo de D&D 5e.

O frontend usa a própria Open5e API para buscar conteúdo.

**Tecnologias:**
- Vue 3
- Nuxt 3

**API:**
- Open5e API

**Por que estudar:** interessante para sair do ecossistema React e ver como Vue/Nuxt trabalha com uma API externa.

---

### 10. 🎌 Animex

**Link:** https://github.com/tirthajyoti-ghosh/Animex

Embora seja de anime em vez de videogame, é uma ótima referência de projeto baseado em entretenimento.

É uma SPA com visual inspirado na Netflix, permitindo:
- pesquisar animes;
- navegar por gêneros;
- visualizar detalhes;
- explorar conteúdo.

**Tecnologias:**
- React
- Redux

**API:**
- Jikan API

**Por que estudar:** pode servir de inspiração para criar catálogos de jogos, filmes, animes ou séries.

---

## 🏆 Meu ranking pessoal

| Posição | Projeto | Motivo |
|---|---|---|
| 🥇 | **Gameo** | API + IA/ML + recomendação |
| 🥈 | **Pokegames** | API realmente alimentando mecânicas de jogo |
| 🥉 | **MTG Deck Forge** | Projeto completo e bastante criativo |
| 4️⃣ | **D&D Combat Tracker** | API + canvas + multiplayer/sincronização |
| 5️⃣ | **Game Store Monorepo** | Arquitetura full-stack muito completa |
| 6️⃣ | **Video Games on RAWG** | Combina várias fontes de dados |
| 7️⃣ | **Pokémon Team Builder** | API externa + backend próprio |
| 8️⃣ | **GameHub Mobile** | Boa referência para React Native |
| 9️⃣ | **Open5e** | Excelente referência de Vue/Nuxt |
| 🔟 | **Animex** | Boa inspiração visual para catálogos |

## 💡 Projetos que eu usaria como inspiração para criar algo próprio

Se a intenção for **fazer um projeto para portfólio**, eu não copiaria nenhum deles diretamente. Eu pegaria as ideias e criaria algo como:

1. **🎮 Game Detective** — descubra o jogo através de pistas da RAWG.
2. **⚔️ Game Battle** — dois jogos se enfrentam e o usuário escolhe o vencedor.
3. **🎰 Game Roulette** — filtros + sorteio de um jogo para jogar.
4. **🏆 Game Awards** — usuário cria seu próprio prêmio de jogos.
5. **📊 Game Personality** — responde perguntas e recebe recomendações.
6. **👻 Horror Game Database** — catálogo de jogos de terror com nível de medo.
7. **🎮 Minha Biblioteca Gamer** — jogos favoritos, backlog, zerados e abandonados.
8. **🃏 Deck Builder** — inspirado no MTG Deck Forge, mas para outro card game.
9. **🧙 RPG Generator** — personagem + inimigos + missão gerados através de APIs.
10. **🎮 Game + Soundtrack** — informações do jogo + trilha sonora relacionada.

Essas ideias são especialmente interessantes porque você consegue demonstrar **consumo de API, tratamento de dados, componentes, filtros, estados, persistência, responsividade e lógica de aplicação**, em vez de apenas fazer uma página que lista resultados.

## 🔗 Fontes consultadas

- [Gameo](https://github.com/victoria-lo/Gameo)
- [Pokegames](https://github.com/radespratama/pokegames)
- [MTG Deck Forge](https://github.com/AleBL/magic-the-gathering-deckforge)
- [D&D Combat Tracker](https://github.com/yohannjouanneau/dnd-combat-tracker)
- [Game Store Monorepo](https://github.com/nphivu414/game-store-monorepo-app)
- [Video Games on RAWG](https://github.com/theDavidBarton/video-games-on-RAWG-react-app)
- [GameHub](https://github.com/natsalete/GameHub)
- [Pokémon Team Builder](https://github.com/asjuanguilherme/pokemon-team-builder)
- [Open5e](https://github.com/open5e/open5e)
- [Animex](https://github.com/tirthajyoti-ghosh/Animex)
