/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    base: '/flowtos/',
    plugins: [react()],
    server: {
        port: 3000,
    },
    build: {
        outDir: 'build',
    },
    css: {
        preprocessorOptions: {
            scss: {
                // Bootstrap 5 still relies on @import and global Sass functions
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
            },
        },
    },
    test: {
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        passWithNoTests: true,
    },
})
