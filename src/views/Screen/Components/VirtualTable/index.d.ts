import { CSSProperties } from 'vue'

/**
 * 表格列配置项接口
 */
export interface KeyItem {
  /** 列标题 */
  name: string
  /** 数据字段名或取值函数 */
  key: string | ((item: any) => any)
  /** 单元格样式函数 */
  style?: (value: any, item: any) => CSSProperties
  /** 列宽度 */
  width?: string
}

/**
 * VirtualTable 组件属性接口
 */
export interface VirtualTableProps {
  /** 表格高度 */
  tableHeight?: string
  /** 表头与表格的间距 */
  theadMarginBottom?: string
  /** 表头配置 */
  header: KeyItem[]
  /** 表格数据 */
  contentList?: any[]
  /** 表格样式覆盖 */
  tableThemeOverrides?: any
  /** 是否可点击 */
  clickable?: boolean
  /** 行间距 */
  itemMargin?: number
  /** 表头样式 */
  theadStyle?: CSSProperties
  /** 行样式 */
  rowStyle?: CSSProperties
  /** 选中行样式 */
  selectedRowStyle?: CSSProperties
  /** 默认选中的行ID */
  defaultSelectedId?: string | number | null
}

/**
 * VirtualTable 组件事件接口
 */
export interface VirtualTableEmits {
  /** 点击行事件 */
  clickItem: [event: MouseEvent, item: any, index: number]
  /** 滚动事件 */
  scroll: [event: Event]
  /** 选中行改变事件 */
  'update:selectedId': [id: string | number | null]
}

/**
 * VirtualTable 组件暴露的方法和属性接口
 */
export interface VirtualTableExpose {
  /** 滚动到指定位置 */
  scrollTo: (options: { top?: number; index?: number; behavior?: ScrollBehavior }) => void
  /** 获取当前选中的ID */
  getSelectedId: () => string | number | null
  /** 设置选中的ID */
  setSelectedId: (id: string | number | null) => void
  /** 清除选中状态 */
  clearSelection: () => void
  /** 滚动到顶部 */
  scrollToTop: () => void
  /** 滚动到底部 */
  scrollToBottom: () => void
  /** 虚拟列表引用 */
  virtualListRef: any
  /** 表格容器引用 */
  virtualTableContainerRef: any
}

/**
 * 滚动选项接口
 */
export interface ScrollOptions {
  /** 滚动到的垂直位置 */
  top?: number
  /** 滚动到的行索引 */
  index?: number
  /** 滚动行为 */
  behavior?: ScrollBehavior
}

/**
 * 表格数据项接口（示例）
 */
export interface TableDataItem {
  /** 唯一标识符 */
  id: string | number
  /** 其他数据字段 */
  [key: string]: any
}
