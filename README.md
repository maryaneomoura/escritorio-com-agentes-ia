# Escritório com agentes de IA

Tutorial para montar uma equipe de agentes de IA com um escritório virtual em pixel art: do primeiro prompt ao escritório funcionando. Inclui o código do escritório e os prompts da equipe, do conteúdo e da prospecção.

![Escritório virtual com 16 personagens](tutorial/imagens/escritorio.png)

Os exemplos usam nomes inventados. Os prompts têm campos como `[NEGÓCIO]` e `[CIDADE]` para você adaptar ao seu trabalho.

> **Gere as suas próprias imagens.** Os desenhos deste repositório são provisórios. Crie o seu cenário e os seus personagens no ChatGPT, em pixel art: o [passo 3](tutorial/03-criar-as-suas-imagens.md) tem os prompts prontos e mostra onde colocar cada arquivo.

## Como as peças se encaixam

| Peça | Para que serve |
|---|---|
| **Você** | Dá o briefing, aprova e decide o que sai |
| **Claude Code** | Coordena: divide o pedido, cria as tarefas e confere as entregas |
| **[Paperclip](https://github.com/paperclipai/paperclip)** | Guarda os agentes, as tarefas e o histórico |
| **Agentes** | Cada um faz uma função: pesquisa, texto, design, vídeo |
| **Escritório virtual** (`app/`) | Mostra a equipe e o estado real de cada agente |

As caminhadas e conversas dos personagens são só animação. O trabalho de verdade é o que aparece nas tarefas do Paperclip.

## Tutorial

1. [Preparar o computador](tutorial/01-preparar.md)
2. [Abrir o escritório](tutorial/02-abrir-o-escritorio.md)
3. [Criar as suas imagens no ChatGPT](tutorial/03-criar-as-suas-imagens.md)
4. [Criar a equipe](tutorial/04-criar-a-equipe.md)
5. [Ligar o escritório à equipe](tutorial/05-ligar-o-escritorio.md)
6. [Fazer o primeiro pedido](tutorial/06-primeiro-pedido.md)
7. [Produzir conteúdo com a sua voz](tutorial/07-conteudo.md)
8. [Prospectar sem mensagem genérica](tutorial/08-prospeccao.md)
9. [Colocar na internet (opcional)](tutorial/09-colocar-na-internet.md)
10. [Erros que já cometemos](tutorial/10-erros.md)

Quer construir o seu do zero, em vez de usar este código? Siga os [prompts de construção](prompts/1-construir-o-escritorio.md).

## Prompts

| Arquivo | Conteúdo |
|---|---|
| [1. Construir o escritório](prompts/1-construir-o-escritorio.md) | Sequência para criar o app do zero |
| [2. Equipe](prompts/2-equipe.md) | Instruções dos agentes, por função |
| [3. Coordenação](prompts/3-coordenacao-CLAUDE.md) | Modelo de `CLAUDE.md` para o coordenador |
| [4. Voz e conteúdo](prompts/4-voz-e-conteudo.md) | Voz da marca, estrategista e rotina semanal |
| [5. Prospecção](prompts/5-prospeccao.md) | Verificar contatos e escrever mensagens pessoais |
| [6. Imagens](prompts/6-imagens.md) | Prompts extras de pixel art, em inglês |

## Regras que valem para tudo

- A IA prepara; uma pessoa aprova. Nada é enviado, publicado ou pago sem um "ok" claro.
- Nenhum fato inventado: nem número, nem resultado, nem depoimento, nem contato.
- Senhas, chaves e listas de clientes nunca entram no repositório.
