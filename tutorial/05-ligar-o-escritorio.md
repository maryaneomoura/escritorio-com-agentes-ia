# 5. Ligar o escritório à equipe

Cada personagem precisa saber qual agente do Paperclip ele representa.

1. Na pasta `app`, copie o arquivo de configuração:

   ```bash
   cp .env.example .env
   ```

2. Abra o `.env` e preencha `PAPERCLIP_COMPANY_ID` com o ID da sua empresa. Este comando lista as empresas e os IDs:

   ```bash
   curl -s http://127.0.0.1:3100/api/companies
   ```

3. Veja os IDs dos seus agentes:

   ```bash
   npm run equipe
   ```

4. Abra o `src/equipe.json` e cole cada ID no campo `id` do personagem certo. Quem você ainda não criou pode ficar como está.

5. Confira e abra de novo. O `npm run equipe` marca com ✓ quem já está ligado:

   ```bash
   npm run equipe
   npm run build
   npm start
   ```

O escritório só **lê** o Paperclip. A exceção é o botão da área Operação que cria uma tarefa no backlog, e ele só funciona quando alguém clica. Nenhum agente começa a trabalhar por causa do escritório.

## Trocar nomes e funções

Está tudo no `src/equipe.json`. Os nomes que vêm no projeto são inventados: troque pelos seus.

| Campo | O que é |
|---|---|
| `id` | ID do agente no Paperclip |
| `imagem` | Nome do arquivo em `src/assets/personagens/`, sem o `.png`. Não mude: a área comercial usa esse nome |
| `nome`, `funcao`, `missao`, `entrega` | Textos que aparecem na tela |
| `equipe`, `posto`, `sala` | Grupo e lugar no mapa. Deixe como está no começo |

O personagem com `"imagem": "direcao"` representa você.

Se quiser separar a pesquisa local da nacional, coloque as suas cidades em `CIDADES_LOCAIS`, no `.env`.

**Pronto quando:** o perfil de um personagem mostra o estado real do agente.

[Próximo: fazer o primeiro pedido →](06-primeiro-pedido.md)
