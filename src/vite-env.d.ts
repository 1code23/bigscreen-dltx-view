// / <reference types="vite/client" />

// 全局变量声明
declare let mapvgl: any

interface ImportMetaEnv {
  readonly VITE_DOC_URL: string
  // 可以添加其他环境变量
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
