# Prompts para construir o escritório do zero

Esta sequência foi reescrita a partir do projeto pronto, para servir de guia. Não são as conversas originais. Use no Claude Code, **um prompt por vez**, e só avance quando o anterior estiver funcionando.

## 1. Base

```text
Crie um escritório virtual em React, TypeScript e Vite, com um servidor Node simples
na porta 4173, acessível só neste computador (127.0.0.1). A tela principal mostra a
imagem [CAMINHO DA IMAGEM DO CENÁRIO] inteira, sem distorcer. Quero zoom, arrastar e
botões para cada ambiente. Os textos são em português. Crie testes para o
posicionamento e me mostre a tela funcionando.
```

## 2. Dados reais do Paperclip

```text
Ligue o escritório ao Paperclip em http://127.0.0.1:3100. Leia agentes, tarefas,
atividades e execuções da empresa configurada no .env. Regras:
- só leitura, com uma lista fixa de rotas;
- a chave fica no servidor e nunca chega ao navegador;
- não repasse configurações nem credenciais dos agentes;
- se o Paperclip cair, mostre "estado desconhecido", nunca um estado inventado.
Clicar em um personagem abre o perfil com o estado e as tarefas reais. Teste também
com o Paperclip desligado.
```

## 3. Personagens animados

```text
Separe os personagens do cenário. Use o fundo vazio [ARQUIVO] e as folhas de
personagens [PASTA]. Cada um tem uma mesa, senta na cadeira, atrás do tampo, e pode
caminhar, tomar café, conversar e voltar ao lugar. Eles desviam dos móveis e não
atravessam paredes. Guarde posições de assento separadas das rotas de caminhada.
Deixe claro na interface que isso é uma simulação visual e não o trabalho real.
Inclua pausar, velocidade e voltar à imagem parada. Teste as rotas e o retorno à mesa.
```

## 4. Conversas

```text
Adicione conversas curtas em balões, entre dois personagens, sobre assuntos leves.
Use uma biblioteca local de falas, sem chamar nenhuma IA paga. Cada personagem tem
uma personalidade editável. Os balões não podem cobrir quem fala nem sair da tela.
```

## 5. Área comercial

```text
Crie a área Operação para cadastrar uma empresa e passar por estas etapas: pesquisa,
qualificação, CRM, prospecção, proposta e revisão humana. Salve em um arquivo local
fora do Git, com histórico de alterações e bloqueio de duplicados. Um botão pode
criar uma tarefa no backlog do Paperclip, sem iniciar o agente. Se alguém editar algo
já aprovado, a aprovação cai. Não crie nenhuma função de envio.
```

## 6. Equipe maior

```text
Amplie o escritório para [NÚMERO] pessoas, usando [IMAGEM DE REFERÊNCIA] como
disposição obrigatória. Preserve os personagens, os IDs e as funções que já existem.
Recalcule assentos e rotas para o novo mapa. Antes de terminar, confira visualmente
cada mesa: ninguém flutuando, cortado ou em cima do móvel.
```

## 7. Revisão

```text
Revise o projeto como se fosse entregar a outra pessoa. Rode a compilação e os
testes, abra o escritório no computador e em tela de celular, procure erros no
console e confira se alguma credencial chega ao navegador. Corrija o que encontrar e
diga com clareza o que não conseguiu verificar.
```
