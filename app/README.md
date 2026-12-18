# App do escritório

React, TypeScript e Vite, com servidor Node local. Veja o passo a passo em [tutorial/02-abrir-o-escritorio.md](../tutorial/02-abrir-o-escritorio.md).

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre em modo de desenvolvimento |
| `npm run build` | Compila |
| `npm start` | Abre a versão compilada |
| `npm run office:up` | Abre em segundo plano |
| `npm run equipe` | Mostra quais personagens já estão ligados a um agente |
| `npm run imagens` | Confere e registra as imagens dos personagens |
| `npm test` | Roda os testes |

- `src/equipe.json`: nomes, funções e IDs da equipe
- `src/assets/`: cenário e personagens. **São provisórios: gere os seus** ([passo 3](../tutorial/03-criar-as-suas-imagens.md))
- `src/sprites.json`: criado pelo `npm run imagens`, não precisa editar
- `src/expanded/`: mapa, lugares, rotas e animação
- `src/marketing/` e `src/operations/`: telas de Marketing e Operação
- `server/`: leitura do Paperclip, área comercial e testes
