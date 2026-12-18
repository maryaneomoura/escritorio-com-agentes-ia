# Prompts de imagem

Para trocar as imagens deste projeto, use os prompts do [passo 3 do tutorial](../tutorial/03-criar-as-suas-imagens.md): eles já pedem o formato certo.

Estes aqui são para quem vai construir um escritório do zero. Estão em inglês. Use personagens próprios: não peça famosos nem personagens de séries, e só use o retrato de alguém com autorização.

## Cenário vazio

```text
Illustrated office background for a game. Elevated 3/4 cutaway view, cozy industrial
pixel-art style, exposed brick, honey wood, warm yellow lighting, warm gray polished
concrete floor with a matte finish. Two work islands with six desks each, one meeting
table, two executive desks, a [YOUR BUSINESS] corner, a coffee area, plants and shelves.
Keep a wide clear aisle between all areas. Every desk has a computer and a chair.
NO PEOPLE: all seats are empty, characters will be added separately. No labels, no UI,
no watermark. Landscape 4:3.
```

## Tirar as pessoas de um cenário pronto

```text
Precise edit of this image. Keep the camera, framing, lighting, walls, floor and every
piece of furniture EXACTLY where they are. Only remove all people and floating labels.
Rebuild the small hidden areas with the same desks, chairs and floor. Do not add, move
or redesign anything. The result must align perfectly with the original.
```

## Folha completa de um personagem

Tem 12 ações. O app deste repositório usa uma versão mais simples, com 5 poses.

```text
Game-ready transparent PNG sprite atlas, matching the art style of the reference office.
One original adult character: [HAIR, CLOTHES, ACCESSORIES]. Large rounded head, compact
body, clean dark outlines, warm shading.
Regular grid: SIX columns by TWELVE rows, one full-body sprite per cell, centered, same
scale, feet on the same line. Each row is six frames of one action:
1 walk down-right; 2 walk down-left; 3 walk up-right (back view); 4 walk up-left (back
view); 5 idle; 6 stand up; 7 sit down; 8 drink coffee; 9 talk; 10 read; 11 rest seated;
12 type seated.
Keep face, hair, clothes and proportions identical in all frames. True transparent
background. No chair, desk, shadow, text or grid lines.
```

## Corrigir só uma parte

```text
Precise edit of this sprite atlas. Keep the canvas, the grid and all other rows exactly
the same. ONLY redo row [NUMBER] as [ACTION], with the same character, scale and
position. Keep the background fully transparent.
```

## Conferir antes de usar

- O fundo é transparente de verdade? Às vezes o quadriculado vem pintado na imagem.
- A grade veio no tamanho pedido? A nossa veio diferente e o código precisou se adaptar.
- O rosto e a roupa são iguais em todos os quadros?
- As pernas alternam nas caminhadas?
- Os pés ficam sempre na mesma linha?
