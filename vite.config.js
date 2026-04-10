import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { codeInspectorPlugin } from 'code-inspector-plugin'
import { fileURLToPath, URL } from 'node:url'
import UnoCss from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { defineConfig, loadEnv } from 'vite'
// import { viteExternalsPlugin } from 'vite-plugin-externals'
import vueDevTools from 'vite-plugin-vue-devtools'
// import htmlConfig from 'vite-plugin-html-config'

// https://vitejs.dev/config/
export default ({ mode: VITE_MODE }) => {
  const env = loadEnv(VITE_MODE, process.cwd())

  const plugins = [
    vue(),
    vueJsx(),
    AutoImport({
      imports: ['vue']
    }),
    // viteExternalsPlugin({
    // 'BMap': 'BMapGL',
    // 'Mapvgl': 'mapvgl'
    // }),
    Components({
      resolvers: [ElementPlusResolver()]
    }),
    UnoCss(),
    codeInspectorPlugin({
      bundler: 'vite',
      editor: 'cursor'
    }),
    vueDevTools()
  ]

  return defineConfig({
    root: './',
    base: `/${env.VITE_BASE}/`,
    build: {
      outDir: `./dist/${env.VITE_BASE}`,
      assetsDir: './static/',
      minify: !['false'].includes(env.VITE_IS_MINIFY),
      rollupOptions: {
        output: {
          chunkFileNames: 'static/js/[name]-[hash].js',
          entryFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
        }
      }
    },
    plugins: plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    define: {
      _ISUE_: true
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "./src/style/var.scss";'
        }
      }
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_APP_PORT),
      open: true
    }
  })
}
