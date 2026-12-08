import { expect, test } from 'claude-code/testing'

import { escolher, lerEscolha } from './escolha'

test('sem argumento, /tema alterna entre Névoa e Grafite', async () => {
  expect(escolher('nevoa', '')).toBe('grafite')
  expect(escolher('grafite', undefined)).toBe('nevoa')
  expect(escolher('padrao', '')).toBe('nevoa')
  expect(escolher(lerEscolha(undefined), '')).toBe('grafite')
})

test('com nome, aceita maiúsculas e acento e recusa o resto', async () => {
  expect(escolher('grafite', 'Névoa')).toBe('nevoa')
  expect(escolher('grafite', '  NEVOA ')).toBe('nevoa')
  expect(escolher('nevoa', 'grafite')).toBe('grafite')
  expect(escolher('nevoa', 'azul')).toBeUndefined()
})

test('padrão, original ou claude voltam ao visual do Claude', async () => {
  expect(escolher('nevoa', 'padrão')).toBe('padrao')
  expect(escolher('grafite', 'Padrao')).toBe('padrao')
  expect(escolher('nevoa', 'original')).toBe('padrao')
  expect(escolher('nevoa', 'claude')).toBe('padrao')
})

test('a escolha salva é lida de volta, e um valor estranho conta como Névoa', async () => {
  expect(lerEscolha('grafite')).toBe('grafite')
  expect(lerEscolha('padrao')).toBe('padrao')
  expect(lerEscolha(42)).toBe('nevoa')
})
