# Kings Lêndeas

Plataforma de gestão e transmissão de campeonatos de League of Legends, desenvolvida por Igor Santos. A organização acompanha o campeonato em um painel privado e prepara as cenas que vão ao ar no OBS.

- **Campeonato** — cadastro de equipes e jogadores, calendário, fases, chaveamento e resultados.
- **Draft** — salas para capitães, picks e bans, cronômetro e regras Normal, Fearless e Ironman.
- **Transmissão** — placar, draft, chaveamento, estatísticas e outras cenas para fontes de navegador no OBS.
- **Partida ao vivo** — conector do observador para ler dados da API local do jogo e alimentar o overlay em tempo real.

## Estrutura

| Diretório | Conteúdo |
| --- | --- |
| [arena/](arena/) | Painel, salas, regras de competição, banco de dados e interfaces de transmissão |
| [arena/connector/](arena/connector/) | Código-fonte do conector do observador |
| [gateway/](gateway/) | Gateway de transmissão, com controle de acesso por saída e etapa |

A Arena usa TypeScript, React, Vinext/Next.js e Cloudflare D1 com Drizzle. As cenas do OBS são páginas web em 1920 × 1080.

## Executar a Arena localmente

Use Node.js 22.13 ou superior. Na raiz do repositório, execute:

```sh
cd arena
npm ci
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173). O ambiente local usa autenticação de desenvolvimento. Os recursos que dependem da Riot, do gateway ou de uma publicação hospedada precisam da configuração da sua própria instância.

Para hospedar os dois componentes, configure os IDs nos manifestos de hospedagem, os endereços da Arena e do gateway e as credenciais do servidor. Consulte os guias da [Arena](arena/README.md), do [gateway](gateway/README.md) e do [conector](arena/connector/README.md).

## Testes

Na pasta `arena/`, rode `node --test tests/*.test.mjs`. Na pasta `gateway/`, rode `node --test security.test.mjs worker/live-test.mjs`.

Projeto independente, sem afiliação com a Riot Games.
