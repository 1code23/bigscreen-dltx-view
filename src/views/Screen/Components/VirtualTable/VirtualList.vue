<!--
 * @Author: yaozhen
 * @Date: 2025-01-01 10:00:00
 * @LastEditTime: 2025-10-28 10:43:50
 * @Description: VirtualList - 高性能虚拟列表组件 (优化版)
 * @Features:
 *   - 🚀 使用绝对定位避免translate3d偏移问题
 *   - 📏 支持动态高度，实时测量
 *   - 🎯 超稳定滚动，无回弹问题
 *   - 🔍 支持缩放倍数props传入
 *   - 📱 响应式设计
 *   - 🔧 TypeScript 支持
 *   - ⚡ 大数据量性能优化
 -->
<template>
  <div ref="containerRef" class="virtual-list-container" :style="{ height: height }" @scroll="handleScroll">
    <!-- 虚拟滚动区域 -->
    <div class="virtual-scroll-area" :style="{ height: totalHeight + 'px' }">
      <!-- 可见内容区域 - 使用绝对定位 -->
      <div ref="contentRef" class="virtual-content">
        <div
          v-for="(item, index) in visibleItems"
          :key="getItemKey(item.data, item.index)"
          :ref="(el) => setItemRef(el, item.index)"
          class="virtual-item"
          :style="{
            position: 'absolute',
            top: getItemTop(item.index) + 'px',
            left: '0',
            right: '0'
          }"
          :data-index="item.index">
          <slot :item="item.data" :index="item.index" :visible-index="index"></slot>
        </div>
      </div>
    </div>
    <!-- 合计行插槽 - 固定在底部 -->
    <div v-if="$slots.footer" class="virtual-list-footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { type ComponentPublicInstance, computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

  interface Props {
    /** 数据列表 */
    items: any[]
    /** 容器高度 */
    height?: string
    /** 预估项目高度 */
    estimatedItemHeight?: number
    /** 缓冲区大小 */
    bufferSize?: number
    /** 获取item的key */
    getItemKey?: (item: any, index: number) => string | number
    /** 缩放倍数 */
    scale?: number
    /** 是否启用动态高度测量 */
    enableDynamicHeight?: boolean
    /** 滚动节流时间(ms) */
    scrollThrottle?: number
  }

  const props = withDefaults(defineProps<Props>(), {
    height: '100%',
    estimatedItemHeight: 50,
    bufferSize: 5,
    getItemKey: (item: any, index: number) => item.id || index,
    scale: 1,
    enableDynamicHeight: true,
    scrollThrottle: 16 // 约60fps
  })

  const emit = defineEmits<{
    scroll: [event: Event]
  }>()

  // DOM 引用
  const containerRef = ref<HTMLElement>()
  const contentRef = ref<HTMLElement>()

  // 滚动状态
  const scrollTop = ref(0)
  const containerHeight = ref(0)

  // 项目尺寸和位置缓存
  const itemSizes = ref(new Map<number, number>())
  const itemOffsets = ref<number[]>([])

  // 可见范围
  const startIndex = ref(0)
  const endIndex = ref(0)

  // 性能优化相关
  let isScrolling = false
  let scrollTimer: number | null = null
  let scrollThrottleTimer: number | null = null
  let pendingSizeUpdates = new Set<number>()
  let sizeUpdateTimer: number | null = null

  /**
   * 获取项目高度
   */
  const getItemHeight = (index: number): number => {
    return itemSizes.value.get(index) || props.estimatedItemHeight
  }

  /**
   * 获取项目顶部位置
   */
  const getItemTop = (index: number): number => {
    return itemOffsets.value[index] || 0
  }

  /**
   * 批量更新项目尺寸 - 性能优化版本
   */
  const batchUpdateItemSizes = () => {
    if (pendingSizeUpdates.size === 0) return

    const updates = Array.from(pendingSizeUpdates).sort((a, b) => a - b)
    pendingSizeUpdates.clear()

    // 只重新计算受影响的偏移量
    let needsRecalculation = false
    const minAffectedIndex = Math.min(...updates)

    // 检查是否有实际尺寸变化
    for (const index of updates) {
      const element = contentRef.value?.querySelector(`[data-index="${index}"]`) as HTMLElement
      if (element) {
        const newHeight = element.offsetHeight / props.scale
        const oldHeight = itemSizes.value.get(index) || props.estimatedItemHeight

        if (Math.abs(newHeight - oldHeight) >= 2) {
          itemSizes.value.set(index, newHeight)
          needsRecalculation = true
        }
      }
    }

    if (needsRecalculation) {
      // 只重新计算从最小受影响索引开始的偏移量
      let offset = minAffectedIndex === 0 ? 0 : itemOffsets.value[minAffectedIndex - 1] + getItemHeight(minAffectedIndex - 1)

      for (let i = minAffectedIndex; i < props.items.length; i++) {
        itemOffsets.value[i] = offset
        offset += getItemHeight(i)
      }

      // 触发重新计算可见范围
      nextTick(() => {
        calculateVisibleRange()
      })
    }
  }

  /**
   * 更新项目尺寸并重新计算偏移量 - 优化版本
   */
  const updateItemSize = (index: number, size: number) => {
    const oldSize = itemSizes.value.get(index) || props.estimatedItemHeight

    if (Math.abs(oldSize - size) < 2) return // 尺寸变化小于2px，忽略

    itemSizes.value.set(index, size)

    // 使用批量更新机制
    pendingSizeUpdates.add(index)

    if (sizeUpdateTimer) {
      clearTimeout(sizeUpdateTimer)
    }

    sizeUpdateTimer = window.setTimeout(() => {
      batchUpdateItemSizes()
    }, 100) // 100ms 批量更新
  }

  /**
   * 初始化偏移量 - 优化版本
   */
  const initOffsets = () => {
    if (props.items.length === 0) {
      itemOffsets.value = []
      return
    }

    // 预分配数组大小
    itemOffsets.value = new Array(props.items.length)

    let offset = 0
    for (let i = 0; i < props.items.length; i++) {
      itemOffsets.value[i] = offset
      offset += getItemHeight(i)
    }
  }

  /**
   * 设置项目引用并测量尺寸 - 优化版本
   */
  const setItemRef = (el: Element | ComponentPublicInstance | null, index: number) => {
    if (!el || !props.enableDynamicHeight) return

    const element = '$el' in el ? (el.$el as Element) : (el as Element)

    // 使用ResizeObserver进行高性能尺寸监听 - 优化版本
    if (!(element as HTMLElement).dataset.observed) {
      ;(element as HTMLElement).dataset.observed = 'true'

      const observer = new ResizeObserver((entries) => {
        // 使用 requestAnimationFrame 优化性能
        requestAnimationFrame(() => {
          for (const entry of entries) {
            const height = entry.contentRect.height / props.scale
            updateItemSize(index, height)
          }
        })
      })

      observer.observe(element)

      // 存储observer以便后续清理
      ;(element as any)._resizeObserver = observer
    }
  }

  /**
   * 使用二分查找快速定位起始索引
   */
  const getStartIndex = (scrollTop: number): number => {
    let start = 0
    let end = props.items.length - 1

    while (start <= end) {
      const mid = Math.floor((start + end) / 2)
      const midOffset = itemOffsets.value[mid] || 0

      if (midOffset < scrollTop) {
        start = mid + 1
      } else {
        end = mid - 1
      }
    }

    return Math.max(0, end)
  }

  /**
   * 计算可见范围 - 优化版本
   */
  const calculateVisibleRange = () => {
    if (!containerHeight.value || !props.items.length) return

    const scrollY = scrollTop.value
    const viewHeight = containerHeight.value

    // 使用二分查找快速定位起始索引
    let start = getStartIndex(scrollY)

    // 添加缓冲区
    start = Math.max(0, start - props.bufferSize)

    // 计算结束索引 - 优化版本
    let end = start
    const viewBottom = scrollY + viewHeight
    const maxBufferHeight = props.bufferSize * props.estimatedItemHeight

    while (end < props.items.length) {
      const itemTop = getItemTop(end)

      // 如果项目完全在视口下方，停止
      if (itemTop > viewBottom + maxBufferHeight) {
        break
      }

      end++
    }

    end = Math.min(props.items.length - 1, end - 1 + props.bufferSize)

    // 更新可见范围
    startIndex.value = start
    endIndex.value = end
  }

  /**
   * 计算总高度
   */
  const totalHeight = computed(() => {
    if (!props.items.length) return 0

    const lastIndex = props.items.length - 1
    return (itemOffsets.value[lastIndex] || 0) + getItemHeight(lastIndex)
  })

  /**
   * 计算可见项目
   */
  const visibleItems = computed(() => {
    const result = []

    for (let i = startIndex.value; i <= endIndex.value && i < props.items.length; i++) {
      result.push({
        data: props.items[i],
        index: i
      })
    }

    return result
  })

  /**
   * 高性能滚动处理 - 优化版本
   */
  const handleScroll = (event: Event) => {
    const target = event.target as HTMLElement
    scrollTop.value = target.scrollTop

    // 标记正在滚动
    isScrolling = true

    // 使用节流优化滚动性能
    if (scrollThrottleTimer) {
      clearTimeout(scrollThrottleTimer)
    }

    scrollThrottleTimer = window.setTimeout(() => {
      // 立即计算可见范围
      calculateVisibleRange()

      // 发射滚动事件
      emit('scroll', event)
    }, props.scrollThrottle)

    // 清除之前的定时器
    if (scrollTimer) {
      clearTimeout(scrollTimer)
    }

    // 设置滚动结束标记
    scrollTimer = window.setTimeout(() => {
      isScrolling = false
    }, 100)
  }

  /**
   * 更新容器高度
   */
  const updateContainerHeight = () => {
    if (containerRef.value) {
      const rect = containerRef.value.getBoundingClientRect()
      containerHeight.value = rect.height / props.scale
    }
  }

  /**
   * 滚动到指定位置
   */
  const scrollTo = (options: { index?: number; top?: number; behavior?: ScrollBehavior }) => {
    if (!containerRef.value) return

    let targetScrollTop = 0

    if (typeof options.index === 'number') {
      targetScrollTop = (itemOffsets.value[options.index] || 0) * props.scale
    } else if (typeof options.top === 'number') {
      targetScrollTop = options.top * props.scale
    }

    containerRef.value.scrollTo({
      top: targetScrollTop,
      behavior: options.behavior || 'auto'
    })
  }

  /**
   * 滚动到指定项目
   */
  const scrollToItem = (index: number, behavior: ScrollBehavior = 'auto') => {
    scrollTo({ index, behavior })
  }

  /**
   * ResizeObserver 监听器
   */
  let resizeObserver: ResizeObserver | null = null

  /**
   * 处理尺寸变化
   */
  const handleResize = () => {
    updateContainerHeight()
    calculateVisibleRange()
  }

  /**
   * 监听数据变化 - 优化版本
   */
  watch(
    () => props.items,
    () => {
      // 清空缓存
      itemSizes.value.clear()
      pendingSizeUpdates.clear()

      // 清理定时器
      if (sizeUpdateTimer) {
        clearTimeout(sizeUpdateTimer)
        sizeUpdateTimer = null
      }

      // 重新初始化
      nextTick(() => {
        initOffsets()
        calculateVisibleRange()
      })
    },
    { immediate: true }
  )

  /**
   * 监听缩放变化
   */
  watch(
    () => props.scale,
    () => {
      updateContainerHeight()
      calculateVisibleRange()
    }
  )

  onMounted(() => {
    updateContainerHeight()

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize)

    // 监听容器大小变化
    if (containerRef.value) {
      resizeObserver = new ResizeObserver(handleResize)
      resizeObserver.observe(containerRef.value)
    }

    // 初始化
    nextTick(() => {
      initOffsets()
      calculateVisibleRange()
    })
  })

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    if (resizeObserver) {
      resizeObserver.disconnect()
    }

    if (scrollTimer) {
      clearTimeout(scrollTimer)
    }

    if (scrollThrottleTimer) {
      clearTimeout(scrollThrottleTimer)
    }

    if (sizeUpdateTimer) {
      clearTimeout(sizeUpdateTimer)
    }

    // 清理所有ResizeObserver
    if (contentRef.value) {
      const items = contentRef.value.querySelectorAll('.virtual-item')
      items.forEach((item) => {
        const observer = (item as any)._resizeObserver
        if (observer) {
          observer.disconnect()
        }
      })
    }
  })

  // 暴露方法
  defineExpose({
    scrollTo,
    scrollToItem,
    containerRef,
    contentRef
  })
</script>

<style lang="scss" scoped>
  .virtual-list-container {
    position: relative;
    overflow: auto;

    /* 防止滚动回弹 */
    overscroll-behavior: none;

    /* 启用硬件加速 */
    transform: translateZ(0);

    /* 优化滚动性能 */
    will-change: scroll-position;

    /* 自定义滚动条样式 */
    &::-webkit-scrollbar {
      width: 4px;
    }
    &::-webkit-scrollbar-track {
      background: #005980;
      border-radius: 11px;
    }
    &::-webkit-scrollbar-thumb {
      background: #29a4d8;
      border-radius: 2px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: #2090c4;
    }
  }
  .virtual-scroll-area {
    position: relative;
    width: 100%;
  }
  .virtual-content {
    position: relative;
    width: 100%;
    height: 100%;
  }
  .virtual-item {
    box-sizing: border-box;

    /* 启用GPU加速 */
    transform: translateZ(0);

    /* 优化渲染性能 */
    contain: layout style paint;
  }
  .virtual-list-footer {
    position: sticky;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 10;
    box-sizing: border-box;
    background: inherit;
  }
</style>
