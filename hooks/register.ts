import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { escolher, lerNome, type Nome } from './escolha'
import { makeColors } from './make-colors.js'

// Névoa: quase sem cor, cinzas quentes, a mensagem do usuário só com contorno.
const nevoa = makeColors({
  label: 'Névoa',
  roles: { accent: '#4b5563', danger: '#b4413a', success: '#4f7a4a', warning: '#9a6b1f', pro: '#6b5b8a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f2f2ef',
        'surface-1': '#f7f7f4',
        'surface-2': '#fcfcfa',
        'text-primary': '#161616',
        'text-secondary': '#45453f',
        'text-muted': '#66665f',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#111111',
        'surface-1': '#161616',
        'surface-2': '#1b1b1b',
        'surface-3': '#212121',
        'text-primary': '#ececea',
        'text-secondary': '#c2c2bd',
        'text-muted': '#94948e',
      },
    },
  },
})

// Grafite: cinzas levemente azulados e um único acento azul.
const grafite = makeColors({
  label: 'Minimal grafite',
  roles: { accent: '#3b6fd8', danger: '#c2453d', success: '#3d7d4f', warning: '#a8721a', pro: '#7357c2' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eceff3',
        'surface-1': '#f3f5f8',
        'surface-2': '#fafbfc',
        'text-primary': '#1b1f26',
        'text-secondary': '#3f4652',
        'text-muted': '#5c6470',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#15181d',
        'surface-1': '#1a1e24',
        'surface-2': '#1f242b',
        'surface-3': '#252b33',
        'text-primary': '#e6e9ee',
        'text-secondary': '#c0c6cf',
        'text-muted': '#9aa3af',
      },
    },
    roles: { accent: '#7aa2f7' },
  },
})

const TEMAS: Record<Nome, { titulo: string; look: ThemeSetArgs }> = {
  nevoa: {
    titulo: 'Névoa',
    look: {
      colors: nevoa.theme,
      style: {
        UserMessage: {
          backgroundColor: 'surface-0',
          borderColor: 'border-strong',
          borderWidth: 1,
          radius: 4,
          paddingX: 12,
          paddingY: 8,
          shadow: 'none',
        },
        ToolUse: { radius: 4 },
      },
    },
  },
  grafite: {
    titulo: 'Minimal grafite',
    look: {
      colors: grafite.theme,
      style: {
        UserMessage: {
          backgroundColor: 'surface-2',
          borderColor: 'border',
          borderWidth: 1,
          radius: 8,
          paddingX: 12,
          paddingY: 8,
          shadow: 'none',
        },
        ToolUse: { radius: 6 },
      },
    },
  },
}

const CHAVE = 'tema'

async function aplicar($: EngineInterface, nome: Nome) {
  const { look } = TEMAS[nome]
  try {
    return await $.theme.set(look)
  } catch (error) {
    // Uma versão do app que não aceita `style` ainda recebe as cores.
    $.ui.log(String(error))
    return await $.theme.set({ colors: look.colors })
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'tema',
      description: 'Troca o tema: nevoa ou grafite (sem argumento, alterna)',
      argumentHint: '[nevoa|grafite]',
    })
    const nome = lerNome(await $.store.get(CHAVE))
    const set = await aplicar($, nome)
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('command.run', { command: 'tema' }, async ($, e) => {
    const digitado = (e.args ?? '').trim()
    const nome = escolher(lerNome(await $.store.get(CHAVE)), digitado)
    if (nome === undefined) {
      return { text: `Tema desconhecido: "${digitado}". Use /tema nevoa ou /tema grafite.` }
    }

    await $.store.set(CHAVE, nome)
    const set = await aplicar($, nome)
    const titulo = TEMAS[nome].titulo

    return {
      text: set.isDrawn
        ? `Tema ${titulo} aplicado.`
        : `Tema ${titulo} salvo, mas não aparece aqui: ${set.reason}`,
    }
  })
}
