import { createApp } from 'vue'
import * as echarts from 'echarts'

import App from './App.vue'

import '@/assets/font/font.css' // 引入字体

import 'element-plus/dist/index.css'
import './permission.js'
import 'animate.css'
import 'vue3-video-play/dist/style.css' // 引入css
import 'virtual:uno.css'
import 'animate.css'
import 'znyg-frontend-common/theme-default/index.css'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
// import naive from 'naive-ui'
import { createPinia } from 'pinia'
import vue3videoPlay from 'vue3-video-play' // 引入组件
import znyg from 'znyg-frontend-common'
import znygmap from 'znyg-frontend-map'

const app = createApp(App)
// app.use(naive)
app.use(znyg)
app.use(ElementPlus, { locale: zhCn })
app.use(router)
app.use(vue3videoPlay)
app.use(createPinia())
// ak为百度地图的key
app.use(znygmap, { ak: 'YjxrxPjai8rvi1OMQcbMArVrr3nud54u' })

// app.use(BinDatav)
app.config.globalProperties.$echarts = echarts
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')
