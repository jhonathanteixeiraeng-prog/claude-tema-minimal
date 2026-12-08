export type Nome = 'nevoa' | 'grafite'

/** Um dos temas do mod, ou `padrao`: o visual original do Claude. */
export type Escolha = Nome | 'padrao'

/** Lê a escolha salva; qualquer outra coisa conta como Névoa. */
export function lerEscolha(valor: unknown): Escolha {
  return valor === 'grafite' || valor === 'padrao' ? valor : 'nevoa'
}

/**
 * O que `/tema <args>` pede: sem argumento alterna entre Névoa e Grafite
 * (do padrão vai para Névoa); com nome aceita maiúsculas e acento.
 * `undefined` quando o nome não existe.
 */
export function escolher(atual: Escolha, args: string | undefined): Escolha | undefined {
  const pedido = (args ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
  if (pedido === '') {
    return atual === 'nevoa' ? 'grafite' : 'nevoa'
  }
  if (pedido === 'nevoa' || pedido === 'grafite') {
    return pedido
  }
  if (pedido === 'padrao' || pedido === 'original' || pedido === 'claude') {
    return 'padrao'
  }

  return undefined
}
