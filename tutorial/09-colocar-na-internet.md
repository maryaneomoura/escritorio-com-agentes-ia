# 9. Colocar na internet (opcional)

Só é preciso se você quiser abrir o escritório fora do seu computador. Exige um servidor próprio (VPS) e um domínio. Se nunca mexeu com isso, peça ajuda a alguém da área.

## A regra principal

O Paperclip e o escritório devem escutar **só dentro do servidor** (`127.0.0.1`). Quem fica na internet é um programa na frente deles, com HTTPS e senha. Sem isso, qualquer pessoa poderia dar ordens aos seus agentes.

Exemplo com [Caddy](https://caddyserver.com/docs/), que cuida do HTTPS sozinho:

```caddyfile
studio.exemplo.com.br {
	@outra_origem {
		header Origin *
		not header Origin https://studio.exemplo.com.br
	}
	respond @outra_origem 403

	basic_auth {
		seu-usuario COLE_AQUI_A_SENHA_EMBARALHADA
	}
	reverse_proxy 127.0.0.1:4173 {
		header_up Host 127.0.0.1:4173
		header_up Origin http://127.0.0.1:4173
	}
}
```

A senha embaralhada sai do comando `caddy hash-password`.

## Antes de mexer no servidor, peça isto

```text
Primeiro só leia: me diga o que está rodando, quais portas estão abertas e onde
ficam os backups. Não reinicie, não instale e não apague nada. Depois me mostre
o plano, o risco de cada passo e como desfazer. Só execute depois do meu ok.
Nunca mostre senhas ou chaves na conversa.
```

## Confira no fim

- Abrir o endereço em uma janela anônima pede senha.
- As portas 3100 e 4173 não abrem de fora.
- Existe backup diário, com uma cópia **fora** desse servidor, e você já testou restaurar.
- A senha está em um gerenciador de senhas.

[Próximo: erros que já cometemos →](10-erros.md)
