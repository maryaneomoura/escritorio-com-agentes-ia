# 10. Erros que já cometemos

| O que aconteceu | O que fazer |
|---|---|
| Os agentes pararam depois de uma atualização, porque o caminho do programa apontava para uma versão que foi apagada | Aponte para o atalho do programa, não para a pasta da versão |
| Um agente falhou porque o modelo escolhido não era aceito pela conta | Teste com a tarefa `6 x 7` sempre que trocar de modelo ou de conta |
| O coordenador disse que os agentes estavam pausados sem olhar o estado atual | Exija que ele consulte a API antes de afirmar qualquer estado |
| Uma tarefa automática continuou usando um texto antigo | Ao mudar uma regra, revise também as tarefas agendadas |
| E-mails iguais para muita gente, com pouca resposta | Pesquise cada empresa e escreva uma mensagem de verdade |
| Textos cheios de clichê de IA | Use fatos reais e proíba os clichês pelo nome |
| Muitas versões de vídeo reprovadas | Aprove antes um quadro parado, com uma referência visual |
| O escritório parecia fora do ar, mas o favorito apontava para o endereço antigo | Atualize os favoritos quando mudar de endereço |

## Prompt para investigar um problema

```text
[O QUE NÃO FUNCIONA]. Descubra a causa antes de mudar qualquer coisa. Só leitura.
Me diga o que você testou, o que viu, a causa provável e o menor conserto possível.
Separe o que você confirmou do que é suposição.
```

[Voltar ao início](../README.md)
