import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig, lazyPlugins } from 'vite-plus'

const config = defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    semi: false,
    singleQuote: true,
    sortImports: {
      newlinesBetween: true,
      groups: [
        'builtin',
        'external',
        'internal', // your "@/..." alias
        ['parent', 'sibling', 'index'],
        'style',
      ],
    },
    sortTailwindcss: {
      stylesheet: './src/styles.css', // path to the file with your @import "tailwindcss"
      functions: ['cn', 'cva', 'clsx'],
    },
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
  server: {
    host: true,
    allowedHosts: ['crablike-numeric-backtrack.ngrok-free.dev', '.trycloudflare.com'],
  },

  resolve: { tsconfigPaths: true },
  plugins: lazyPlugins(() => [
    devtools(),
    tailwindcss(),
    tanstackStart(),
    nitro({}),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ]),
})

export default config
