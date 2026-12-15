import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { voidVue } from '@void/vue/plugin'
import Icons from 'unplugin-icons/vite'
import { defineConfig } from 'vite'
import { voidPlugin } from 'void'
import { contentPlugin } from './scripts/content-plugin.ts'
import { devPort } from './src/config.ts'

export default defineConfig({
    server: { port: devPort },
    preview: { port: devPort },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    plugins: [
        contentPlugin(),
        voidPlugin(),
        voidVue(),
        tailwindcss(),
        Icons({ compiler: 'vue3' }),
    ],
})
