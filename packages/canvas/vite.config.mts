import { cssLayer } from '@nightshadeui/vite';
import vue from '@vitejs/plugin-vue';
import { Features } from 'lightningcss';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
    build: {
        lib: {
            entry: 'src/main/index.ts',
            formats: ['es'],
            fileName: 'canvas',
        },
        rolldownOptions: {
            external: ['vue', 'mesh-ioc', '@flexent/dom', /^@nightshadeui\//],
            // mesh-ioc uses class names as binding keys.
            output: { keepNames: true },
        },
        cssMinify: 'lightningcss',
    },
    css: {
        transformer: 'lightningcss',
        lightningcss: {
            cssModules: true,
            exclude: Features.LightDark,
        }
    },
    plugins: [
        cssLayer('nightshade-components'),
        vue({}),
        dts({
            entryRoot: 'src/main',
            include: ['src/main/**'],
        }),
    ],
});
