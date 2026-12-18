# 2. Abrir o escritório

No Terminal, entre na pasta deste repositório e rode:

```bash
cd app
npm install
npm run build
npm start
```

Abra http://127.0.0.1:4173.

O escritório já aparece com 16 personagens. **Os desenhos são provisórios**: no próximo passo você gera os seus no ChatGPT. Por enquanto é normal ver o aviso **Conexão indisponível**: o estado de cada um fica desconhecido até você ligar a sua equipe, no passo 5.

## O que dá para fazer

- Clicar em um personagem para abrir o perfil dele.
- Usar as abas para ir direto a cada área.
- Aproximar com a rolagem e arrastar para explorar.
- Abrir **Marketing** para ver as especialidades da equipe.
- Abrir **Operação** para cadastrar empresas e acompanhar as etapas comerciais.

Os dados da Operação ficam só no seu computador, em `app/data/`, e não vão para o Git.

Para fechar, aperte `Ctrl + C` no Terminal. Para deixar aberto em segundo plano, use `npm run office:up`.

**Pronto quando:** você vê o escritório e consegue clicar em um personagem.

[Próximo: criar as suas imagens →](03-criar-as-suas-imagens.md)
