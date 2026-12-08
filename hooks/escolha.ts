export type Nome = 'nevoa' | 'grafite'

/** Lê o tema salvo; qualquer outra coisa conta como Névoa. */
export function lerNome(valor: unknown): Nome {
  return valor === 'grafite' ? 'grafite' : 'nevoa'
}

/**
 * O tema que `/tema <args>` pede: sem argumento alterna a partir do atual,
 * com nome aceita maiúsculas e acento. `undefined` quando o nome não existe.
 */
export function escolher(atual: Nome, args: string | undefined): Nome | undefined {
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

  return undefined
}
