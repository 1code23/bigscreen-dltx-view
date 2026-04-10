<!--
 * @Author: yaozhen
 * @Date: 2025-01-01 10:00:00
 * @Description: VirtualTable 组件演示页面
 -->
<template>
  <div class="demo-container">
    <div class="demo-header">
      <h1>VirtualTable 虚拟滚动表格组件演示</h1>
      <p>基于 NaiveUI 虚拟列表的高性能表格组件，支持大量数据渲染</p>
    </div>

    <!-- 基础功能演示 -->
    <n-card class="demo-section" title="🚀 基础功能演示">
      <template #header-extra>
        <n-space>
          <n-button size="small" @click="generateData">重新生成数据</n-button>
          <n-button size="small" @click="scrollToTop">滚动到顶部</n-button>
          <n-button size="small" @click="scrollToMiddle">滚动到中间</n-button>
        </n-space>
      </template>

      <div class="demo-controls">
        <n-space>
          <n-checkbox v-model:checked="basicConfig.clickable">启用行点击</n-checkbox>
          <n-input-number v-model:value="basicConfig.itemMargin" :min="0" :max="10" placeholder="行间距" style="width: 120px">
            <template #prefix>间距</template>
          </n-input-number>
          <n-select v-model:value="basicConfig.height" :options="heightOptions" style="width: 150px" placeholder="表格高度" />
        </n-space>
      </div>

      <VirtualTable
        ref="basicTableRef"
        :header="basicHeader"
        :content-list="basicDataList"
        :table-height="basicConfig.height"
        :clickable="basicConfig.clickable"
        :item-margin="basicConfig.itemMargin"
        :default-selected-id="selectedRowId"
        @click-item="handleBasicClick"
        @update:selected-id="onSelectionChange"
        @scroll="handleScroll">
        <!-- 自定义状态列 -->
        <template #cell-status="{ row, value }">
          <n-tag :type="getStatusType(value)" size="small">
            {{ value }}
          </n-tag>
        </template>

        <!-- 自定义级别列 -->
        <template #cell-level="{ value }">
          <div class="level-cell" :style="getLevelStyle(value)">
            {{ value }}
          </div>
        </template>

        <!-- 自定义操作列 -->
        <template #cell-actions="{ row, index }">
          <n-space size="small">
            <n-button size="tiny" type="primary" @click.stop="editRow(row, index)">编辑</n-button>
            <n-button size="tiny" type="error" @click.stop="deleteRow(row, index)">删除</n-button>
          </n-space>
        </template>
      </VirtualTable>
    </n-card>

    <!-- 主题样式演示 -->
    <n-card class="demo-section" title="🎨 主题样式演示">
      <template #header-extra>
        <n-select v-model:value="currentTheme" :options="themeOptions" style="width: 150px" @update:value="changeTheme" />
      </template>

      <VirtualTable
        ref="themeTableRef"
        :header="themeHeader"
        :content-list="themeDataList"
        :table-height="'450px'"
        :clickable="true"
        :thead-style="currentThemeStyles.theadStyle"
        :row-style="currentThemeStyles.rowStyle"
        :selected-row-style="currentThemeStyles.selectedRowStyle"
        :item-margin="2"
        @click-item="handleThemeClick">
        <!-- 自定义进度列 -->
        <template #cell-progress="{ value }">
          <n-progress
            type="line"
            :percentage="value"
            :show-indicator="false"
            :height="6"
            :color="value > 80 ? '#52c41a' : value > 50 ? '#faad14' : '#ff4d4f'" />
        </template>

        <!-- 自定义评分列 -->
        <template #cell-rating="{ value }">
          <n-rate :value="value" size="small" readonly color="#fadb14" />
        </template>

        <!-- 自定义头像列 -->
        <template #cell-avatar="{ row }">
          <n-avatar :size="28" :src="row.avatar" :fallback-src="'https://via.placeholder.com/28x28/4A90E2/FFFFFF?text=' + row.name.charAt(0)" />
        </template>
      </VirtualTable>
    </n-card>

    <!-- 大数据量演示 -->
    <n-card class="demo-section" title="⚡ 大数据量性能演示">
      <template #header-extra>
        <n-space>
          <n-text>数据量：{{ largeDataList.length.toLocaleString() }} 条</n-text>
          <n-button size="small" @click="generateLargeData(50000)">生成5万条数据</n-button>
          <n-button size="small" @click="generateLargeData(100000)">生成10万条数据</n-button>
        </n-space>
      </template>

      <div class="performance-info">
        <n-space>
          <n-statistic label="渲染时间" :value="renderTime" suffix="ms" />
          <n-statistic label="内存使用" :value="memoryUsage" suffix="MB" />
          <n-statistic label="滚动位置" :value="scrollPosition" />
        </n-space>
      </div>

      <VirtualTable
        ref="largeTableRef"
        :header="largeDataHeader"
        :content-list="largeDataList"
        :table-height="'500px'"
        :clickable="false"
        :item-margin="1"
        @scroll="trackPerformance">
        <!-- 自定义数值列 -->
        <template #cell-value="{ value }">
          <n-number-animation :from="0" :to="value" :duration="1000" :precision="2" />
        </template>
      </VirtualTable>
    </n-card>

    <!-- 功能测试区域 -->
    <n-card class="demo-section" title="🧪 功能测试">
      <n-space vertical size="large">
        <div>
          <h4>选中状态控制</h4>
          <n-space>
            <n-button @click="selectFirstRow">选中第一行</n-button>
            <n-button @click="selectRandomRow">随机选中</n-button>
            <n-button @click="clearSelection">清除选中</n-button>
            <n-text v-if="selectedRowId">当前选中ID：{{ selectedRowId }}</n-text>
          </n-space>
        </div>

        <div>
          <h4>滚动控制</h4>
          <n-space>
            <n-button @click="scrollToTop">滚动到顶部</n-button>
            <n-button @click="scrollToBottom">滚动到底部</n-button>
            <n-input-number v-model:value="scrollToIndex" placeholder="输入行号" style="width: 120px" />
            <n-button @click="scrollToSpecificRow">滚动到指定行</n-button>
          </n-space>
        </div>

        <div>
          <h4>数据操作</h4>
          <n-space>
            <n-button @click="addRandomRow">添加随机行</n-button>
            <n-button @click="removeRandomRow">删除随机行</n-button>
            <n-button @click="updateRandomRow">更新随机行</n-button>
            <n-button @click="sortData">按ID排序</n-button>
          </n-space>
        </div>
      </n-space>
    </n-card>

    <!-- 事件日志 -->
    <n-card class="demo-section" title="📋 事件日志">
      <template #header-extra>
        <n-button size="small" @click="clearLogs">清空日志</n-button>
      </template>

      <div class="event-logs">
        <div v-for="(log, index) in eventLogs" :key="index" class="log-item" :class="log.type">
          <span class="log-time">{{ log.time }}</span>
          <span class="log-type">{{ log.type }}</span>
          <span class="log-message">{{ log.message }}</span>
        </div>
        <div v-if="eventLogs.length === 0" class="no-logs">暂无事件日志</div>
      </div>
    </n-card>
  </div>
</template>

<script setup lang="ts">
  import { computed, CSSProperties, onMounted, ref } from 'vue'

  import { VirtualTable } from './index'
  import type { KeyItem, VirtualTableExpose } from './index.d'
  import {
    NAvatar,
    NButton,
    NCard,
    NCheckbox,
    NInputNumber,
    NNumberAnimation,
    NProgress,
    NRate,
    NSelect,
    NSpace,
    NStatistic,
    NTag,
    NText,
    useMessage
  } from 'naive-ui'

  const message = useMessage()

  // 基础演示配置
  const basicConfig = ref({
    clickable: true,
    itemMargin: 2,
    height: '400px'
  })

  const heightOptions = [
    { label: '300px', value: '300px' },
    { label: '400px', value: '400px' },
    { label: '500px', value: '500px' },
    { label: '600px', value: '600px' }
  ]

  // 表格引用
  const basicTableRef = ref<VirtualTableExpose>()
  const themeTableRef = ref<VirtualTableExpose>()
  const largeTableRef = ref<VirtualTableExpose>()

  // 选中状态
  const selectedRowId = ref<string | number | null>(null)
  const scrollToIndex = ref<number>(100)

  // 基础表头配置
  const basicHeader: KeyItem[] = [
    { name: 'ID', key: 'id', width: '80px' },
    { name: '事件来源', key: 'source', width: '120px' },
    { name: '事件类型', key: 'type', width: '150px' },
    { name: '发生时间', key: 'time', width: '160px' },
    { name: '位置', key: 'location', width: '200px' },
    { name: '级别', key: 'level', width: '80px' },
    { name: '状态', key: 'status', width: '100px' },
    { name: '操作', key: 'actions', width: '150px' }
  ]

  // 主题演示表头
  const themeHeader: KeyItem[] = [
    { name: '头像', key: 'avatar', width: '60px' },
    { name: '姓名', key: 'name', width: '120px' },
    { name: '部门', key: 'department', width: '120px' },
    { name: '职位', key: 'position', width: '140px' },
    { name: '评分', key: 'rating', width: '120px' },
    { name: '进度', key: 'progress', width: '150px' },
    {
      name: '薪资',
      key: (item) => `¥${item.salary?.toLocaleString()}`,
      width: '120px',
      style: (value) => ({
        color: '#52c41a',
        fontWeight: '600'
      })
    }
  ]

  // 大数据表头
  const largeDataHeader: KeyItem[] = [
    { name: 'ID', key: 'id', width: '80px' },
    { name: '数据1', key: 'data1', width: '100px' },
    { name: '数据2', key: 'data2', width: '100px' },
    { name: '数值', key: 'value', width: '120px' },
    { name: '时间戳', key: 'timestamp', width: '160px' },
    { name: '状态', key: 'status', width: '80px' }
  ]

  // 数据源
  const basicDataList = ref<any[]>([])
  const themeDataList = ref<any[]>([])
  const largeDataList = ref<any[]>([])

  // 主题配置
  const currentTheme = ref('default')
  const themeOptions = [
    { label: '默认主题', value: 'default' },
    { label: '深色主题', value: 'dark' },
    { label: '简约主题', value: 'light' },
    { label: '科技蓝', value: 'tech' }
  ]

  // 主题样式定义
  const themes = {
    default: {
      theadStyle: {
        height: '43px',
        fontSize: '16px',
        background: 'linear-gradient(90deg, rgba(18, 141, 255, 0.3) 0%, rgba(18, 141, 255, 0.3) 50%, rgba(3, 216, 255, 0.3) 100%)',
        color: '#ffffff'
      },
      rowStyle: {
        height: '40px',
        fontSize: '14px',
        background: 'rgba(0, 77, 121, 0.3)',
        color: '#ffffff'
      },
      selectedRowStyle: {
        background: 'rgba(35, 102, 173, 1)'
      }
    },
    dark: {
      theadStyle: {
        height: '44px',
        fontSize: '15px',
        background: 'linear-gradient(90deg, #2d3748 0%, #4a5568 100%)',
        color: '#e2e8f0',
        fontWeight: '600'
      },
      rowStyle: {
        height: '40px',
        fontSize: '14px',
        background: 'rgba(45, 55, 72, 0.8)',
        color: '#e2e8f0'
      },
      selectedRowStyle: {
        background: 'rgba(66, 153, 225, 0.4)',
        borderLeft: '3px solid #4299e1'
      }
    },
    light: {
      theadStyle: {
        height: '42px',
        fontSize: '14px',
        background: '#fafafa',
        color: '#262626',
        fontWeight: '500',
        borderBottom: '2px solid #f0f0f0'
      },
      rowStyle: {
        height: '38px',
        fontSize: '13px',
        background: '#ffffff',
        color: '#595959',
        borderBottom: '1px solid #f5f5f5'
      },
      selectedRowStyle: {
        background: '#e6f7ff',
        borderLeft: '3px solid #1890ff'
      }
    },
    tech: {
      theadStyle: {
        height: '46px',
        fontSize: '16px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#ffffff',
        fontWeight: '600'
      },
      rowStyle: {
        height: '42px',
        fontSize: '14px',
        background: 'rgba(102, 126, 234, 0.08)',
        color: '#2d3748'
      },
      selectedRowStyle: {
        background: 'rgba(102, 126, 234, 0.2)',
        borderLeft: '3px solid #667eea'
      }
    }
  }

  const currentThemeStyles = computed(() => themes[currentTheme.value as keyof typeof themes])

  // 性能监控
  const renderTime = ref(0)
  const memoryUsage = ref(0)
  const scrollPosition = ref(0)

  // 事件日志
  const eventLogs = ref<
    Array<{
      time: string
      type: string
      message: string
    }>
  >([])

  // 生成基础数据
  const generateData = () => {
    const sources = ['物联感知', '视频监控', '人工上报', '传感器', '巡检发现']
    const types = ['下立交水位异常', '道路积水', '排水管道堵塞', '泵站故障', '井盖丢失']
    const locations = ['上海市闵行区漕宝路', '上海市浦东新区张江路', '上海市黄浦区南京路', '上海市徐汇区衡山路', '上海市静安区南京西路']
    const levels = ['1', '2', '3']
    const statuses = ['待处置', '处理中', '已处理', '已忽略']

    const data = []
    for (let i = 1; i <= 1000; i++) {
      const hour = Math.floor(Math.random() * 24)
      const minute = Math.floor(Math.random() * 60)
      data.push({
        id: i,
        source: sources[Math.floor(Math.random() * sources.length)],
        type: types[Math.floor(Math.random() * types.length)],
        time: `2024-05-17 ${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
        location: locations[Math.floor(Math.random() * locations.length)],
        level: levels[Math.floor(Math.random() * levels.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)]
      })
    }
    basicDataList.value = data
    addLog('info', `生成了 ${data.length} 条基础演示数据`)
  }

  // 生成主题演示数据
  const generateThemeData = () => {
    const names = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十']
    const departments = ['技术部', '产品部', '设计部', '运营部', '市场部', '人事部']
    const positions = ['高级工程师', '产品经理', 'UI设计师', '运营专员', '市场总监', '人事专员']

    const data = []
    for (let i = 1; i <= 500; i++) {
      data.push({
        id: i,
        avatar: `https://i.pravatar.cc/40?img=${i % 70}`,
        name: names[Math.floor(Math.random() * names.length)] + i,
        department: departments[Math.floor(Math.random() * departments.length)],
        position: positions[Math.floor(Math.random() * positions.length)],
        rating: Math.floor(Math.random() * 5) + 1,
        progress: Math.floor(Math.random() * 100),
        salary: Math.floor(Math.random() * 20000) + 8000
      })
    }
    themeDataList.value = data
  }

  // 生成大数据
  const generateLargeData = (count: number) => {
    const startTime = performance.now()

    const data = []
    for (let i = 1; i <= count; i++) {
      data.push({
        id: i,
        data1: `数据${i}`,
        data2: `项目${i}`,
        value: Math.random() * 1000,
        timestamp: new Date(Date.now() - Math.random() * 86400000 * 365).toISOString().slice(0, 19),
        status: Math.random() > 0.5 ? '正常' : '异常'
      })
    }

    largeDataList.value = data
    renderTime.value = Math.round(performance.now() - startTime)
    updateMemoryUsage()
    addLog('success', `生成了 ${count.toLocaleString()} 条大数据，耗时 ${renderTime.value}ms`)
  }

  // 工具函数
  const getStatusType = (status: string) => {
    const typeMap: Record<string, any> = {
      待处置: 'error',
      处理中: 'warning',
      已处理: 'success',
      已忽略: 'default'
    }
    return typeMap[status] || 'default'
  }

  const getLevelStyle = (level: string) => {
    const styleMap: Record<string, CSSProperties> = {
      '1': {
        background: '#fff2f0',
        border: '1px solid #ffccc7',
        color: '#cf1322',
        padding: '2px 8px',
        borderRadius: '4px',
        fontWeight: '500'
      },
      '2': {
        background: '#fff7e6',
        border: '1px solid #ffd591',
        color: '#d48806',
        padding: '2px 8px',
        borderRadius: '4px',
        fontWeight: '500'
      },
      '3': {
        background: '#f6ffed',
        border: '1px solid #b7eb8f',
        color: '#389e0d',
        padding: '2px 8px',
        borderRadius: '4px',
        fontWeight: '500'
      }
    }
    return styleMap[level] || {}
  }

  // 事件处理
  const handleBasicClick = (event: MouseEvent, row: any, index: number) => {
    addLog('click', `点击了第 ${index + 1} 行，ID: ${row.id}`)
  }

  const handleThemeClick = (event: MouseEvent, row: any, index: number) => {
    addLog('click', `主题演示表格：点击了 ${row.name}`)
  }

  const handleScroll = (event: Event) => {
    // 限制滚动日志频率
    if (Math.random() < 0.01) {
      addLog('scroll', '表格滚动事件触发')
    }
  }

  const onSelectionChange = (id: string | number | null) => {
    selectedRowId.value = id
    addLog('select', `选中行变化: ${id}`)
  }

  // 功能方法
  const editRow = (row: any, index: number) => {
    addLog('action', `编辑第 ${index + 1} 行: ${row.source || row.name}`)
    message.info(`编辑操作：${row.source || row.name}`)
  }

  const deleteRow = (row: any, index: number) => {
    addLog('action', `删除第 ${index + 1} 行: ${row.source || row.name}`)
    message.warning(`删除操作：${row.source || row.name}`)
  }

  const changeTheme = (theme: string) => {
    addLog('theme', `切换到 ${themeOptions.find((t) => t.value === theme)?.label} 主题`)
  }

  // 控制方法
  const scrollToTop = () => {
    basicTableRef.value?.scrollToTop()
    themeTableRef.value?.scrollToTop()
    largeTableRef.value?.scrollToTop()
    addLog('control', '滚动到顶部')
  }

  const scrollToMiddle = () => {
    const middleIndex = Math.floor(basicDataList.value.length / 2)
    basicTableRef.value?.scrollTo({ index: middleIndex, behavior: 'smooth' })
    addLog('control', `滚动到中间位置 (第${middleIndex}行)`)
  }

  const scrollToBottom = () => {
    basicTableRef.value?.scrollToBottom()
    themeTableRef.value?.scrollToBottom()
    largeTableRef.value?.scrollToBottom()
    addLog('control', '滚动到底部')
  }

  const scrollToSpecificRow = () => {
    if (scrollToIndex.value > 0 && scrollToIndex.value <= basicDataList.value.length) {
      basicTableRef.value?.scrollTo({ index: scrollToIndex.value - 1, behavior: 'smooth' })
      addLog('control', `滚动到第 ${scrollToIndex.value} 行`)
    } else {
      message.error('行号超出范围')
    }
  }

  const selectFirstRow = () => {
    if (basicDataList.value.length > 0) {
      selectedRowId.value = basicDataList.value[0].id
      basicTableRef.value?.setSelectedId(basicDataList.value[0].id)
      addLog('select', '选中第一行')
    }
  }

  const selectRandomRow = () => {
    if (basicDataList.value.length > 0) {
      const randomIndex = Math.floor(Math.random() * basicDataList.value.length)
      const randomRow = basicDataList.value[randomIndex]
      selectedRowId.value = randomRow.id
      basicTableRef.value?.setSelectedId(randomRow.id)
      addLog('select', `随机选中第 ${randomIndex + 1} 行`)
    }
  }

  const clearSelection = () => {
    selectedRowId.value = null
    basicTableRef.value?.clearSelection()
    addLog('select', '清除选中状态')
  }

  // 数据操作
  const addRandomRow = () => {
    const newId = Math.max(...basicDataList.value.map((item) => item.id)) + 1
    const newRow = {
      id: newId,
      source: '新增数据',
      type: '测试事件',
      time: new Date().toLocaleString(),
      location: '测试地点',
      level: '1',
      status: '待处置'
    }
    basicDataList.value.push(newRow)
    addLog('data', `添加了新行，ID: ${newId}`)
  }

  const removeRandomRow = () => {
    if (basicDataList.value.length > 0) {
      const randomIndex = Math.floor(Math.random() * basicDataList.value.length)
      const removedRow = basicDataList.value.splice(randomIndex, 1)[0]
      addLog('data', `删除了第 ${randomIndex + 1} 行，ID: ${removedRow.id}`)
    }
  }

  const updateRandomRow = () => {
    if (basicDataList.value.length > 0) {
      const randomIndex = Math.floor(Math.random() * basicDataList.value.length)
      basicDataList.value[randomIndex].time = new Date().toLocaleString()
      addLog('data', `更新了第 ${randomIndex + 1} 行的时间`)
    }
  }

  const sortData = () => {
    basicDataList.value.sort((a, b) => a.id - b.id)
    addLog('data', '按ID排序数据')
  }

  // 性能监控
  const trackPerformance = (event: Event) => {
    const target = event.target as HTMLElement
    scrollPosition.value = Math.round(target.scrollTop)

    // 定期更新内存使用情况
    if (Math.random() < 0.001) {
      updateMemoryUsage()
    }
  }

  const updateMemoryUsage = () => {
    if ('memory' in performance) {
      const memory = (performance as any).memory
      memoryUsage.value = Math.round(memory.usedJSHeapSize / 1024 / 1024)
    }
  }

  // 日志管理
  const addLog = (type: string, message: string) => {
    eventLogs.value.unshift({
      time: new Date().toLocaleTimeString(),
      type,
      message
    })

    // 限制日志数量
    if (eventLogs.value.length > 100) {
      eventLogs.value = eventLogs.value.slice(0, 100)
    }
  }

  const clearLogs = () => {
    eventLogs.value = []
    addLog('system', '清空了事件日志')
  }

  // 初始化
  onMounted(() => {
    generateData()
    generateThemeData()
    generateLargeData(10000)
    updateMemoryUsage()
    addLog('system', 'VirtualTable 演示页面已加载')
  })
</script>

<style lang="less" scoped>
  .demo-container {
    padding: 24px;
    background: #001529;
    min-height: 100vh;
    color: #ffffff;

    .demo-header {
      text-align: center;
      margin-bottom: 32px;

      h1 {
        color: #ffffff;
        font-size: 32px;
        margin-bottom: 16px;
      }

      p {
        color: #8c8c8c;
        font-size: 16px;
      }
    }

    .demo-section {
      margin-bottom: 32px;

      :deep(.n-card-header) {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      :deep(.n-card__content) {
        padding: 16px;
      }
    }

    .demo-controls {
      margin-bottom: 16px;
      padding: 12px;
      background: rgba(255, 255, 255, 0.04);
      border-radius: 6px;
    }

    .performance-info {
      margin-bottom: 16px;
      padding: 12px;
      background: rgba(0, 123, 255, 0.1);
      border-radius: 6px;
      border: 1px solid rgba(0, 123, 255, 0.3);

      :deep(.n-statistic-label) {
        color: #8cc8ff;
      }

      :deep(.n-statistic-value) {
        color: #ffffff;
      }
    }

    .level-cell {
      display: inline-block;
      text-align: center;
      min-width: 60px;
    }

    .event-logs {
      max-height: 300px;
      overflow-y: auto;
      background: rgba(0, 0, 0, 0.3);
      border-radius: 6px;
      padding: 12px;

      .log-item {
        display: flex;
        gap: 12px;
        padding: 6px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        font-family: 'Consolas', 'Monaco', monospace;
        font-size: 12px;

        &:last-child {
          border-bottom: none;
        }

        .log-time {
          color: #8c8c8c;
          min-width: 80px;
        }

        .log-type {
          min-width: 60px;
          font-weight: 500;
        }

        .log-message {
          flex: 1;
        }

        &.info .log-type {
          color: #1890ff;
        }

        &.success .log-type {
          color: #52c41a;
        }

        &.warning .log-type {
          color: #faad14;
        }

        &.error .log-type {
          color: #ff4d4f;
        }

        &.click .log-type {
          color: #722ed1;
        }

        &.scroll .log-type {
          color: #13c2c2;
        }

        &.select .log-type {
          color: #eb2f96;
        }

        &.action .log-type {
          color: #fa8c16;
        }

        &.theme .log-type {
          color: #52c41a;
        }

        &.control .log-type {
          color: #1890ff;
        }

        &.data .log-type {
          color: #faad14;
        }

        &.system .log-type {
          color: #8c8c8c;
        }
      }

      .no-logs {
        text-align: center;
        color: #8c8c8c;
        padding: 24px;
      }

      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 3px;
      }

      &::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.3);
        border-radius: 3px;

        &:hover {
          background: rgba(255, 255, 255, 0.4);
        }
      }
    }

    // 深色主题下的卡片样式
    :deep(.n-card) {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);

      .n-card-header {
        color: #ffffff;

        .n-card-header__main {
          color: #ffffff;
        }
      }
    }

    // 表单控件样式
    :deep(.n-input-number) {
      .n-input__input-el {
        color: #ffffff;
      }
    }

    :deep(.n-select) {
      .n-base-selection {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.2);

        .n-base-selection-label {
          color: #ffffff;
        }
      }
    }

    :deep(.n-checkbox) {
      .n-checkbox__label {
        color: #ffffff;
      }
    }
  }

  h4 {
    color: #ffffff;
    margin: 0 0 12px 0;
    font-size: 14px;
    font-weight: 500;
  }
</style>
