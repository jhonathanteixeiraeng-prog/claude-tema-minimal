# tema-minimal

Dois temas minimalistas para o Claude Desktop, cada um com modo claro e escuro:

- **Névoa**: quase sem cor, cinzas quentes, sua mensagem só com um contorno fino.
- **Minimal grafite**: cinzas levemente azulados e um único acento azul.

O mod começa na Névoa. Para trocar, use o comando `/tema`:

- `/tema` alterna entre os dois
- `/tema nevoa` ou `/tema grafite` escolhe um direto
- `/tema padrao` volta ao visual original do Claude

A escolha fica salva para as próximas sessões.

## Instalar

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install tema-minimal --marketplace jhonathanteixeiraeng-prog/claude-tema-minimal
```

Responda `y` para adicionar o marketplace e escolha o escopo (o de usuário vem primeiro).

Pelo shell:

```bash
claude plugin install tema-minimal --marketplace jhonathanteixeiraeng-prog/claude-tema-minimal
```

No app desktop, onde `/plugin` não funciona: clique em + ao lado da caixa de mensagem, depois em Plugins, Add marketplace com `jhonathanteixeiraeng-prog/claude-tema-minimal`, e então Add plugin.

Os temas aparecem no app desktop e no app de celular; o terminal não desenha temas.
