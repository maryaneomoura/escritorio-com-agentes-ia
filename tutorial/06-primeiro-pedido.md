# 6. Fazer o primeiro pedido

O Claude Code entra como coordenador. Ele não faz tudo sozinho: divide o trabalho, passa para os agentes e confere o que volta.

1. Crie uma pasta para o seu negócio.
2. Copie para ela o modelo [prompts/3-coordenacao-CLAUDE.md](../prompts/3-coordenacao-CLAUDE.md), com o nome `CLAUDE.md`, e preencha os campos.
3. Abra o Claude Code nessa pasta e mande:

```text
Leia o CLAUDE.md e confira pela API do Paperclip quais agentes existem e o estado
atual de cada um. Só leitura: não crie tarefa e não execute ninguém. Me diga em
poucas linhas quem está disponível e o que está parado.
```

4. Depois, faça um pedido pequeno e completo:

```text
Objetivo: [o que você quer conseguir]
Entrega: [exemplo: 3 ideias de post com texto da capa]
Contexto: [produto, público, fotos ou links que pode usar]
Prazo: [data]

Antes de executar, me mostre quem faz o quê. Só comece depois do meu ok.
```

## Como avaliar a entrega

- Os fatos têm fonte?
- Serviria para qualquer concorrente? Então está genérico.
- Falta alguma coisa que você pediu?

Quando corrigir, diga **o motivo**. "Não gostei" muda um texto. "Não gostei porque parece propaganda de restaurante, e eu vendo a foto" muda todos os próximos. Peça para o coordenador guardar a correção no arquivo de regras.

**Pronto quando:** você aprovou a primeira entrega.

[Próximo: produzir conteúdo com a sua voz →](07-conteudo.md)
