# VirtualTable 快速使用指南

## 🚀 快速开始

### 1. 基础用法

```vue
<template>
  <VirtualTable
    :header="tableHeader"
    :content-list="tableData"
    tableHeight="400px"
  />
</template>

<script setup>
import { VirtualTable } from '@/components/Pages/VirtualTable'

const tableHeader = [
  { name: 'ID', key: 'id', width: '80px' },
  { name: '姓名', key: 'name', width: '120px' },
  { name: '年龄', key: 'age', width: '80px' }
]

const tableData = [
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 }
]
</script>
```

### 2. 启用交互功能

```vue
<template>
  <VirtualTable
    :header="tableHeader"
    :content-list="tableData"
    :clickable="true"
    tableHeight="400px"
    @click-item="handleRowClick"
  />
</template>

<script setup>
const handleRowClick = (event, row, index) => {
  console.log('点击了行:', row)
}
</script>
```

### 3. 自定义单元格

```vue
<template>
  <VirtualTable
    :header="tableHeader"
    :content-list="tableData"
    tableHeight="400px"
  >
    <!-- 自定义状态列 -->
    <template #cell-status="{ row, value }">
      <n-tag :type="value === '活跃' ? 'success' : 'default'">
        {{ value }}
      </n-tag>
    </template>
  </VirtualTable>
</template>
```

### 4. 自定义样式

```vue
<template>
  <VirtualTable
    :header="tableHeader"
    :content-list="tableData"
    :thead-style="customTheadStyle"
    :row-style="customRowStyle"
    tableHeight="400px"
  />
</template>

<script setup>
const customTheadStyle = {
  height: '48px',
  background: '#1890ff',
  color: '#fff'
}

const customRowStyle = {
  height: '44px',
  background: '#fafafa'
}
</script>
```

## 📝 常用配置

| 属性 | 类型 | 说明 |
|------|------|------|
| `header` | `KeyItem[]` | 表头配置 |
| `contentList` | `any[]` | 数据列表 |
| `tableHeight` | `string` | 表格高度 |
| `clickable` | `boolean` | 是否可点击 |
| `theadStyle` | `CSSProperties` | 表头样式 |
| `rowStyle` | `CSSProperties` | 行样式 |

## 🎨 样式预设

```javascript
// 深色主题
const darkTheme = {
  theadStyle: {
    background: '#2d3748',
    color: '#e2e8f0'
  },
  rowStyle: {
    background: 'rgba(45, 55, 72, 0.6)',
    color: '#e2e8f0'
  }
}

// 简约主题  
const lightTheme = {
  theadStyle: {
    background: '#fafafa',
    color: '#262626'
  },
  rowStyle: {
    background: '#ffffff',
    color: '#595959'
  }
}
```

## 📋 完整示例

查看 `demo.vue` 文件获取完整的使用示例和功能演示。 