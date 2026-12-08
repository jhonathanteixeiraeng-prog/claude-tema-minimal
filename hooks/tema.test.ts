import { expect, test } from 'claude-code/testing'

import { escolher, lerNome } from './escolha'

test('sem argumento, /tema alterna a partir do tema salvo', async () => {
  expect(escolher('nevoa', '')).toBe('grafite')
  expect(escolher('grafite', undefined)).toBe('nevoa')
  expect(escolher(lerNome(undefined), '')).toBe('grafite')
})

test('com nome, aceita maiúsculas e acento e recusa o resto', async () => {
  expect(escolher('grafite', 'Névoa')).toBe('nevoa')
  expect(escolher('grafite', '  NEVOA ')).toBe('nevoa')
  expect(escolher('nevoa', 'grafite')).toBe('grafite')
  expect(escolher('nevoa', 'azul')).toBeUndefined()
})

test('um valor salvo estranho conta como Névoa', async () => {
  expect(lerNome('grafite')).toBe('grafite')
  expect(lerNome(42)).toBe('nevoa')
})
