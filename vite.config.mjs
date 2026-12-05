import { defineConfig } from 'vite'
import laravel from 'laravel-vite-plugin'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        { name: 'lodash', test: /node_modules[\\/]lodash/ },
                        { name: 'dayjs', test: /node_modules[\\/]dayjs/ },
                        { name: 'sonner', test: /node_modules[\\/]sonner/ },
                        {
                            name: 'reactapexcharts',
                            test: /node_modules[\\/]react-apexcharts/,
                        },
                        {
                            name: 'react-json-pretty',
                            test: /node_modules[\\/]react-json-pretty/,
                        },
                    ],
                },
            },
        },
        chunkSizeWarningLimit: 571,
    },
    server: {
        hmr: { host: 'localhost' },
    },
})
