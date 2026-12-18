# 3. Criar as suas imagens no ChatGPT

> **Os desenhos que vêm no projeto são provisórios.** Eles existem só para o escritório abrir. Gere os seus no ChatGPT, em pixel art, e troque os arquivos.

São dois tipos de imagem:

| Imagem | Onde fica | Formato |
|---|---|---|
| Personagens | `app/src/assets/personagens/`, um arquivo por pessoa | PNG com fundo transparente, 5 poses em uma linha |
| Cenário | `app/src/assets/cenario.png` | PNG deitado, sem pessoas |

Comece por **um personagem só**. Se ele ficar bom, use o mesmo estilo nos outros.

## Gerar um personagem

No ChatGPT, anexe um arquivo da pasta `personagens` como exemplo de poses e mande:

```text
Crie uma imagem em pixel art de um personagem de jogo, para um escritório virtual.
Use a imagem anexada só como referência das poses e da distribuição.

Personagem: [CABELO, ROUPA, ACESSÓRIOS, PROFISSÃO]. Cabeça grande, corpo pequeno,
contorno escuro, pixels bem visíveis.

A imagem tem UMA linha com CINCO poses do mesmo personagem, da esquerda para a direita:
1. sentado, de frente, com as mãos para a frente, como quem digita;
2. andando para a direita, perna direita na frente;
3. andando para a direita, pernas juntas;
4. andando para a direita, perna esquerda na frente;
5. andando para a direita, pernas juntas.

O rosto, o cabelo, a roupa e o tamanho são iguais nas cinco poses. Deixe bastante
espaço vazio entre elas. Corpo inteiro, sem cortar nada. Fundo transparente de verdade,
em PNG. Sem cadeira, mesa, sombra, texto ou linhas de grade.
```

Para o próximo personagem, continue na mesma conversa: "Agora faça outro, no mesmo estilo e com as mesmas poses: [DESCRIÇÃO]".

Quer aparecer no escritório? Anexe uma foto **sua** e peça para transformar em personagem de pixel art. Só use a foto de outra pessoa com autorização. Não use famosos nem personagens de séries, filmes ou jogos.

## Colocar no projeto

1. Baixe a imagem em PNG.
2. Renomeie com o nome do arquivo que ela vai substituir. Cada pessoa usa o nome que está no campo `imagem` do `app/src/equipe.json`. Exemplo: `direcao.png`.
3. Coloque em `app/src/assets/personagens/`, no lugar do antigo.
4. Na pasta `app`, rode:

   ```bash
   npm run imagens
   npm run build
   npm start
   ```

O `npm run imagens` encontra as cinco poses sozinho, em qualquer tamanho de imagem. Se algo estiver errado, ele diz qual arquivo e o que pedir ao ChatGPT.

## Gerar o cenário

As pessoas sentam em pontos fixos do mapa. Por isso, anexe o `cenario.png` atual e peça para **redesenhar por cima**, sem mudar nada de lugar:

```text
Redesenhe este escritório em pixel art, no estilo [ACONCHEGANTE, INDUSTRIAL, MODERNO],
com as cores [CORES]. É o escritório de [SEU NEGÓCIO].

Mantenha EXATAMENTE a posição e o tamanho de cada mesa, cadeira, computador, divisória,
estante, tapete e corredor, e o mesmo enquadramento. Mude só o acabamento: materiais,
cores, luz e detalhes. Na área do alto, à esquerda, coloque [EQUIPAMENTO DO SEU TRABALHO].

Sem pessoas, sem texto e sem marca d'água. PNG na mesma proporção da imagem anexada.
```

Salve como `app/src/assets/cenario.png`, rode `npm run build` e abra o escritório. Confira se todos estão sentados atrás das mesas.

Se alguma mesa mudou de lugar, peça a correção ou ajuste as posições em `app/src/expanded/expanded-layout.mjs`. O Claude Code consegue fazer isso com este pedido:

```text
Troquei o app/src/assets/cenario.png. Compare com as posições em
app/src/expanded/expanded-layout.mjs e ajuste assentos, máscaras das mesas e rotas
para o novo desenho. Abra o escritório e confira cada mesa: ninguém flutuando,
cortado ou em cima do móvel. No fim, rode npm test.
```

## Se der errado

| Problema | O que pedir ao ChatGPT |
|---|---|
| O quadriculado aparece pintado no fundo | "Refaça com fundo transparente de verdade, sem desenhar o quadriculado" |
| As poses estão encostadas | "Deixe mais espaço vazio entre as cinco poses" |
| O rosto muda entre as poses | "Use o mesmo rosto, cabelo e roupa da primeira pose em todas" |
| Veio com mais ou menos poses | "São exatamente cinco poses, em uma linha só" |

**Pronto quando:** o seu personagem aparece sentado à mesa dele.

[Próximo: criar a equipe →](04-criar-a-equipe.md)
