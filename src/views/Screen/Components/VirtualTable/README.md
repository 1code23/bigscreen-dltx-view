# VirtualTable 虚拟滚动表格组件

基于 NaiveUI 虚拟列表的高性能表格组件，专为大数据量渲染场景设计。

## ✨ 特性

- 🚀 **虚拟滚动** - 支持万级数据渲染，性能卓越
- 🎨 **高度自定义** - 支持表头、行、选中状态等样式自定义
- 📱 **响应式设计** - 自适应容器尺寸变化
- 🖱️ **交互增强** - 支持行选择、点击事件、键盘导航
- 🔧 **TypeScript** - 完整的类型定义支持
- 🎯 **插槽系统** - 灵活的单元格内容自定义
- ⚡ **性能优化** - 智能渲染，仅渲染可视区域
- 🛠️ **易于集成** - 简单的API设计，快速上手

## 📦 安装使用

### 基础用法

```vue
<template>
  <VirtualTable
    :header="tableHeader"
    :content-list="tableData"
    :clickable="true"
    table-height="400px"
    @click-item="handleRowClick"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { VirtualTable } from '@/components/Pages/VirtualTable'
import type { KeyItem } from '@/components/Pages/VirtualTable'

// 表头配置
const tableHeader: KeyItem[] = [
  { name: 'ID', key: 'id', width: '80px' },
  { name: '姓名', key: 'name', width: '120px' },
  { name: '年龄', key: 'age', width: '80px' },
  { name: '邮箱', key: 'email', width: '200px' },
  { name: '操作', key: 'actions', width: '150px' }
]

// 表格数据
const tableData = ref([
  { id: 1, name: '张三', age: 25, email: 'zhangsan@example.com' },
  { id: 2, name: '李四', age: 30, email: 'lisi@example.com' },
  // ... 更多数据
])

// 行点击事件
const handleRowClick = (event: MouseEvent, row: any, index: number) => {
  console.log('点击行：', row, '索引：', index)
}
</script>
```

### 高级用法

```vue
<template>
  <VirtualTable
    ref="tableRef"
    :header="advancedHeader"
    :content-list="largeDataset"
    :clickable="true"
    :thead-style="customTheadStyle"
    :row-style="customRowStyle"
    :selected-row-style="customSelectedStyle"
    :default-selected-id="selectedId"
    table-height="600px"
    item-margin="2"
    @click-item="handleSelection"
    @scroll="handleScroll"
    @update:selected-id="onSelectionChange"
  >
    <!-- 自定义状态列 -->
    <template #cell-status="{ row, value }">
      <n-tag :type="getStatusType(value)" size="small">
        {{ value }}
      </n-tag>
    </template>
    
    <!-- 自定义操作列 -->
    <template #cell-actions="{ row }">
      <n-space size="small">
        <n-button size="tiny" type="primary" @click="editRow(row)">
          编辑
        </n-button>
        <n-button size="tiny" type="error" @click="deleteRow(row)">
          删除
        </n-button>
      </n-space>
    </template>
  </VirtualTable>
</template>

<script setup lang="ts">
import { ref, computed, CSSProperties } from 'vue'
import { VirtualTable } from '@/components/Pages/VirtualTable'
import type { KeyItem, VirtualTableExpose } from '@/components/Pages/VirtualTable'

const tableRef = ref<VirtualTableExpose>()
const selectedId = ref<string | number>(1)

// 高级表头配置
const advancedHeader: KeyItem[] = [
  { name: 'ID', key: 'id', width: '80px' },
  { name: '姓名', key: 'name', width: '120px' },
  { 
    name: '年龄', 
    key: 'age', 
    width: '80px',
    style: (value) => ({
      color: value > 50 ? '#ff4d4f' : '#52c41a'
    })
  },
  { name: '邮箱', key: 'email', width: '200px' },
  { 
    name: '状态', 
    key: (item) => item.isActive ? '活跃' : '非活跃',
    width: '100px'
  },
  { name: '操作', key: 'actions', width: '150px' }
]

// 自定义样式
const customTheadStyle: CSSProperties = {
  height: '48px',
  fontSize: '16px',
  fontWeight: '600',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#ffffff'
}

const customRowStyle: CSSProperties = {
  height: '44px',
  fontSize: '14px',
  background: 'rgba(255, 255, 255, 0.02)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
}

const customSelectedStyle: CSSProperties = {
  background: 'rgba(102, 126, 234, 0.2)',
  borderLeft: '3px solid #667eea'
}

// 生成大量数据
const largeDataset = computed(() => {
  return Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `用户${i + 1}`,
    age: Math.floor(Math.random() * 50) + 20,
    email: `user${i + 1}@example.com`,
    isActive: Math.random() > 0.3
  }))
})

// 方法
const getStatusType = (status: string) => {
  return status === '活跃' ? 'success' : 'default'
}

const editRow = (row: any) => {
  console.log('编辑：', row)
}

const deleteRow = (row: any) => {
  console.log('删除：', row)
}

const handleSelection = (event: MouseEvent, row: any, index: number) => {
  selectedId.value = row.id
}

const handleScroll = (event: Event) => {
  // 处理滚动事件
}

const onSelectionChange = (id: string | number | null) => {
  console.log('选中行变化：', id)
}

// 程序化控制
const scrollToTop = () => {
  tableRef.value?.scrollToTop()
}

const scrollToRow = (index: number) => {
  tableRef.value?.scrollTo({ index, behavior: 'smooth' })
}
</script>
```

## 🔧 API 参考

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `header` | `KeyItem[]` | **必需** | 表头配置数组 |
| `contentList` | `any[]` | `[]` | 表格数据数组 |
| `tableHeight` | `string` | `'100%'` | 表格容器高度 |
| `theadMarginBottom` | `string` | `'5px'` | 表头与内容的间距 |
| `clickable` | `boolean` | `false` | 是否启用行点击功能 |
| `itemMargin` | `number` | `1` | 行间距（像素） |
| `theadStyle` | `CSSProperties` | - | 表头自定义样式 |
| `rowStyle` | `CSSProperties` | - | 行自定义样式 |
| `selectedRowStyle` | `CSSProperties` | - | 选中行自定义样式 |
| `defaultSelectedId` | `string \| number \| null` | `null` | 默认选中的行ID |
| `tableThemeOverrides` | `TableThemeOverrides` | - | NaiveUI表格主题覆盖 |

### KeyItem 接口

```typescript
interface KeyItem {
  name: string                                    // 列标题
  key: string | ((item: any) => any)             // 字段名或取值函数
  style?: (value: any, item: any) => CSSProperties // 单元格样式函数
  width?: string                                  // 列宽度
}
```

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `clickItem` | `(event: MouseEvent, item: any, index: number)` | 行点击事件 |
| `scroll` | `(event: Event)` | 滚动事件 |
| `update:selectedId` | `(id: string \| number \| null)` | 选中行变化事件 |

### Slots

#### cell-{key}

自定义单元格内容渲染。

```vue
<template #cell-status="{ row, value, index }">
  <n-badge :value="value" :type="row.isImportant ? 'error' : 'default'" />
</template>
```

**插槽参数：**
- `row`: 当前行数据
- `value`: 当前单元格值  
- `index`: 行索引

### Methods

通过 `ref` 调用组件方法：

```typescript
interface VirtualTableExpose {
  scrollTo(options: ScrollOptions): void          // 滚动到指定位置
  getSelectedId(): string | number | null         // 获取选中行ID
  setSelectedId(id: string | number | null): void // 设置选中行ID
  clearSelection(): void                          // 清除选中状态
  scrollToTop(): void                            // 滚动到顶部
  scrollToBottom(): void                         // 滚动到底部
  virtualListRef: any                            // 虚拟列表引用
  virtualTableContainerRef: any                  // 容器引用
}
```

### ScrollOptions

```typescript
interface ScrollOptions {
  top?: number              // 滚动位置
  index?: number            // 行索引
  behavior?: ScrollBehavior // 滚动行为
}
```

## 🎨 样式自定义

### 默认样式

```typescript
// 表头默认样式
const defaultTheadStyle = {
  height: '43px',
  fontSize: '20px',
  background: 'linear-gradient(90deg, rgba(18, 141, 255, 0.3) 0%, rgba(18, 141, 255, 0.3) 50%, rgba(3, 216, 255, 0.3) 100%)'
}

// 行默认样式
const defaultRowStyle = {
  height: '43px',
  fontSize: '16px',
  background: 'rgba(0, 77, 121, 0.3)'
}

// 选中行默认样式
const defaultSelectedRowStyle = {
  background: 'rgba(35, 102, 173, 1)'
}
```

### 主题预设

#### 1. 深色主题

```typescript
const darkTheme = {
  theadStyle: {
    height: '40px',
    background: 'linear-gradient(90deg, #2d3748 0%, #4a5568 100%)',
    color: '#e2e8f0',
    fontSize: '14px',
    fontWeight: '600'
  },
  rowStyle: {
    height: '36px',
    background: 'rgba(45, 55, 72, 0.6)',
    color: '#e2e8f0',
    fontSize: '13px'
  },
  selectedRowStyle: {
    background: 'rgba(66, 153, 225, 0.3)',
    borderLeft: '3px solid #4299e1'
  }
}
```

#### 2. 简约白色主题

```typescript
const lightTheme = {
  theadStyle: {
    height: '42px',
    background: '#fafafa',
    color: '#262626',
    fontSize: '14px',
    fontWeight: '500',
    borderBottom: '2px solid #f0f0f0'
  },
  rowStyle: {
    height: '38px',
    background: '#ffffff',
    color: '#595959',
    fontSize: '13px',
    borderBottom: '1px solid #f5f5f5'
  },
  selectedRowStyle: {
    background: '#e6f7ff',
    borderLeft: '3px solid #1890ff'
  }
}
```

#### 3. 科技蓝主题

```typescript
const techBlueTheme = {
  theadStyle: {
    height: '44px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '600'
  },
  rowStyle: {
    height: '40px',
    background: 'rgba(102, 126, 234, 0.05)',
    color: '#2d3748',
    fontSize: '14px'
  },
  selectedRowStyle: {
    background: 'rgba(102, 126, 234, 0.15)',
    borderLeft: '3px solid #667eea'
  }
}
```

## 🚀 性能优化

### 1. 数据处理优化

```typescript
// 使用计算属性进行数据筛选和排序
const filteredData = computed(() => {
  return rawData.value
    .filter(item => item.name.includes(searchText.value))
    .sort((a, b) => a.id - b.id)
})

// 避免在渲染过程中进行复杂计算
const processedData = computed(() => {
  return rawData.value.map(item => ({
    ...item,
    displayName: `${item.firstName} ${item.lastName}`,
    statusText: item.status === 1 ? '活跃' : '非活跃'
  }))
})
```

### 2. 样式优化

```typescript
// 预计算样式，避免在渲染中动态计算
const rowStyles = computed(() => {
  const baseStyle = { height: '40px', fontSize: '14px' }
  return {
    normal: { ...baseStyle, background: '#ffffff' },
    warning: { ...baseStyle, background: '#fff7e6' },
    error: { ...baseStyle, background: '#fff2f0' }
  }
})
```

### 3. 事件优化

```typescript
// 使用防抖处理滚动事件
import { debounce } from 'lodash-es'

const handleScroll = debounce((event: Event) => {
  // 处理滚动逻辑
}, 16) // 约60fps
```

## 📋 最佳实践

### 1. 数据结构设计

```typescript
interface TableRow {
  id: string | number  // 必须包含唯一标识符
  [key: string]: any   // 其他数据字段
}

// 推荐的数据结构
const tableData: TableRow[] = [
  {
    id: 'user_001',
    name: '张三',
    age: 25,
    department: '技术部',
    status: 'active',
    createTime: '2024-01-01T00:00:00Z'
  }
]
```

### 2. 列配置最佳实践

```typescript
const headerConfig: KeyItem[] = [
  // 简单字段
  { name: 'ID', key: 'id', width: '80px' },
  
  // 函数计算字段
  { 
    name: '全名', 
    key: (item) => `${item.firstName} ${item.lastName}`,
    width: '150px'
  },
  
  // 带样式的字段
  {
    name: '状态',
    key: 'status',
    width: '100px',
    style: (value) => ({
      color: value === 'active' ? '#52c41a' : '#ff4d4f',
      fontWeight: '500'
    })
  }
]
```

### 3. 错误处理

```typescript
const safeTableData = computed(() => {
  try {
    return rawData.value?.filter(item => item && typeof item === 'object') || []
  } catch (error) {
    console.error('表格数据处理错误：', error)
    return []
  }
})
```

### 4. 内存管理

```typescript
// 在组件卸载时清理资源
onUnmounted(() => {
  // 清理定时器、监听器等
  if (scrollTimer) {
    clearTimeout(scrollTimer)
  }
})
```

## ⚠️ 注意事项

1. **数据标识符**：确保每行数据都有唯一的 `id` 字段
2. **性能考虑**：虚拟滚动已优化性能，避免额外的性能优化措施
3. **样式权重**：组件内部样式可能需要 `!important` 覆盖
4. **响应式**：组件自动适应容器尺寸变化
5. **内存使用**：大数据集建议进行分页或懒加载
6. **浏览器兼容**：需要支持现代浏览器特性

## 🔍 故障排除

### 常见问题

#### Q: 表格不显示数据？
A: 检查 `contentList` 是否正确传入，数据项是否包含 `id` 字段。

#### Q: 自定义样式不生效？
A: 确保样式具有足够的权重，或使用 `!important`。

#### Q: 滚动性能差？
A: 检查是否在渲染函数中进行了复杂计算，建议使用计算属性。

#### Q: 选中状态异常？
A: 确保数据项的 `id` 字段唯一且不变。

## 🎯 路线图

- [ ] 支持表头固定和列固定
- [ ] 增加拖拽排序功能
- [ ] 支持行分组和展开
- [ ] 增加导出功能
- [ ] 支持无限滚动加载
- [ ] 增加键盘导航支持

## �� 许可证

MIT License