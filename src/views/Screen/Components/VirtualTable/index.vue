<!--
 * @Author: yaozhen
 * @Date: 2025-01-01 10:00:00
 * @LastEditTime: 2025-10-28 10:53:33
 * @Description: VirtualTable - 基于NaiveUI虚拟列表的高性能表格组件
 * @Features:
 *   - 🚀 虚拟滚动支持大量数据渲染
 *   - 🎨 支持自定义表头和行样式
 *   - 📱 响应式设计，自适应容器高度
 *   - 🖱️ 支持行点击选择
 *   - 🔧 TypeScript 支持
 *   - 🎯 插槽支持，灵活自定义单元格内容
 *   - 🔢 支持序号列显示
 *   - 📝 支持空状态显示
 -->
<template>
  <div class="virtual-table-container" ref="virtualTableContainerRef">
    <!-- 表格头部 -->
    <div class="table-header" :style="computedTheadStyle">
      <div class="tr">
        <!-- 序号列 -->
        <div v-if="showIndex" class="th" :style="{ width: indexWidth }">
          {{ indexTitle }}
        </div>
        <!-- 数据列 -->
        <div v-for="(item, ind) in header" :key="ind" class="th" :style="getHeaderColumnStyle(item, ind)">
          {{ item.name }}
        </div>
      </div>
    </div>

    <!-- 虚拟列表内容 -->
    <div class="virtual-content-container">
      <!-- 空状态显示 -->
      <div v-if="!contentList || contentList.length === 0" class="empty-state">
        <div class="empty-text">{{ emptyText }}</div>
      </div>
      <!-- 有数据时显示虚拟列表 -->
      <VirtualList
        v-else
        ref="virtualListRef"
        :items="contentListComputed"
        :estimated-item-height="computedRowHeight + itemMargin"
        :get-item-key="(item) => item.key"
        :scale="bodyScale"
        @scroll="handleScroll">
        <template #default="{ item, index }">
          <div
            class="virtual-row-wrapper"
            :style="{
              height: computedRowHeight + 'px',
              marginBottom: itemMargin && index !== contentListComputed.length - 1 ? `${itemMargin}px` : '0px'
            }">
            <div
              class="tr"
              :class="{ clickable }"
              :style="{
                ...computedRowStyle,
                ...(item.id === selectedId ? computedSelectedRowStyle : {}),
                ...getRowBackgroundStyle(index)
              }"
              @click="clickItem($event, item, index)">
              <!-- 序号列 -->
              <div v-if="showIndex" class="td" :style="{ width: indexWidth }">
                <el-tooltip
                  :content="String(index + 1)"
                  placement="top"
                  :disabled="String(index + 1).length <= 10"
                  :append-to-body="false">
                  <div class="ellipsis-text">{{ index + 1 }}</div>
                </el-tooltip>
              </div>
              <!-- 数据列 -->
              <div
                v-for="(keyItem, ind) in header"
                :key="ind"
                class="td"
                :style="{
                  ...(keyItem.style ? keyItem.style(typeof keyItem.key === 'string' ? item[keyItem.key] : keyItem.key(item), item) : {}),
                  ...getContentColumnStyle(keyItem, ind)
                }">
                <slot
                  :name="`cell-${typeof keyItem.key === 'string' ? keyItem.key : keyItem.key(item)}`"
                  :row="item"
                  :value="typeof keyItem.key === 'string' ? item[keyItem.key] : keyItem.key(item)"
                  :index="index">
                  <!-- :disabled="String(typeof keyItem.key === 'string' ? item[keyItem.key] : keyItem.key(item)).length <= 20" -->
                  <el-tooltip
                    :content="String(typeof keyItem.key === 'string' ? item[keyItem.key] : keyItem.key(item))"
                    placement="top"
                    :disabled="false"
                    :append-to-body="false">
                    <div class="ellipsis-text">
                      {{ typeof keyItem.key === 'string' ? item[keyItem.key] : keyItem.key(item) }}
                    </div>
                  </el-tooltip>
                </slot>
              </div>
            </div>
          </div>
        </template>
        <!-- 合计行插槽 -->
        <template v-if="$slots.footer" #footer>
          <div class="virtual-row-wrapper" :style="{ height: computedRowHeight + 'px' }">
            <div class="tr footer-row" :style="computedRowStyle">
              <slot name="footer"></slot>
            </div>
          </div>
        </template>
      </VirtualList>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, CSSProperties, nextTick, ref, watch } from 'vue'

  import VirtualList from './VirtualList.vue'

  import { KeyItem } from './index.d'
  import lib from '@/utils/lib'
  // 移除naive-ui依赖，使用element-ui

  interface Props {
    /** 表格高度(使用px单位) */
    tableHeight?: string
    /** 表头与表格的间距(使用px单位) */
    theadMarginBottom?: string
    /** 表头配置 */
    header: KeyItem[]
    /** 表格数据 */
    contentList?: any[]
    /** 是否可点击 */
    clickable?: boolean
    /** 行间距(使用数字) */
    itemMargin?: number
    /** 表头样式 */
    theadStyle?: CSSProperties
    /** 行样式 */
    rowStyle?: CSSProperties
    /** 选中行样式 */
    selectedRowStyle?: CSSProperties
    /** 默认选中的行ID */
    defaultSelectedId?: string | number | null
    /** 是否显示序号列 */
    showIndex?: boolean
    /** 序号列标题 */
    indexTitle?: string
    /** 序号列宽度 */
    indexWidth?: string
    /** 空状态文本 */
    emptyText?: string
  }

  const props = withDefaults(defineProps<Props>(), {
    tableHeight: '100%',
    theadMarginBottom: '2px',
    contentList: () => [],
    clickable: false,
    itemMargin: 2,
    theadStyle: () => ({}),
    rowStyle: () => ({}),
    selectedRowStyle: () => ({}),
    defaultSelectedId: null,
    showIndex: false,
    indexTitle: '序号',
    indexWidth: '60px',
    emptyText: '暂无数据'
  })

  const emit = defineEmits<{
    /** 点击行事件 */
    clickItem: [event: MouseEvent, item: any, index: number]
    /** 滚动事件 */
    scroll: [event: Event]
    /** 选中行改变事件 */
    'update:selectedId': [id: string | number | null]
  }>()

  const bodyScale = 1 // 移除对useEditStore的依赖
  const virtualTableContainerRef = ref<HTMLElement>()
  const selectedId = ref<string | number | null>(props.defaultSelectedId)
  const virtualListRef = ref<any>()

  // 监听默认选中ID的变化
  watch(
    () => props.defaultSelectedId,
    (newId) => {
      selectedId.value = newId
    }
  )

  /**
   * 监听表头配置变化
   */
  watch(
    () => props.header,
    () => {
      // 表头配置变化时，不需要特殊处理
      // 表头和内容都会自动重新渲染
    },
    {
      immediate: true,
      deep: true
    }
  )

  /**
   * 获取表头列样式
   * @param item 列配置项
   * @param index 列索引
   * @returns 列样式对象
   */
  const getHeaderColumnStyle = (item: KeyItem, index: number) => {
    // 始终使用原始逻辑，让表头自然渲染
    return item.width ? { width: item.width } : { flex: 1 }
  }

  /**
   * 获取表格内容列样式
   * @param item 列配置项
   * @param index 列索引
   * @returns 列样式对象
   */
  const getContentColumnStyle = (item: KeyItem, index: number) => {
    // 如果配置了固定宽度，使用固定宽度
    if (item.width) {
      return { width: item.width }
    }

    // 如果没有配置宽度，使用flex: 1自动分配
    return { flex: 1 }
  }

  /**
   * 获取行背景样式
   * @param index 行索引
   * @returns 行背景样式
   */
  const getRowBackgroundStyle = (index: number) => {
    // 奇数行（索引为偶数）
    if (index % 2 === 0) {
      return {
        background: 'linear-gradient(90deg, rgba(0, 118, 162, 0.17) 0%, rgba(39, 156, 200, 0.56) 53%, rgba(0, 79, 129, 0.07) 100%)'
      }
    } else {
      return {
        background: 'linear-gradient(90deg, rgba(0, 40, 85, 0.17) 0%, rgba(5, 87, 142, 0.56) 53%, rgba(0, 79, 129, 0.07) 100%)'
      }
    }
  }

  /**
   * 默认表头样式
   * @description 定义表头的默认样式，包括高度、字体大小和背景渐变
   */
  const defaultTheadStyle: CSSProperties = {
    height: '31px',
    fontSize: '14px',
    fontWeight: '500',
    background: 'linear-gradient(90deg, rgba(18, 141, 255, 0.3) 0%, rgba(18, 141, 255, 0.3) 50%, rgba(3, 216, 255, 0.3) 100%)'
  }

  /**
   * 默认行样式
   * @description 定义表格行的默认样式，包括高度、字体大小（背景色由奇偶行样式控制）
   */
  const defaultRowStyle: CSSProperties = {
    height: '43px',
    fontSize: '14px'
    // 背景色由奇偶行样式控制，不再设置默认背景
  }

  /**
   * 默认选中行样式
   * @description 定义选中行的默认样式，主要是背景色变化
   */
  const defaultSelectedRowStyle: CSSProperties = {
    background: 'rgba(35, 102, 173, 1)'
  }

  /**
   * 计算后的表头样式
   * @description 合并默认表头样式和用户自定义表头样式
   */
  const computedTheadStyle = computed(() => ({
    ...defaultTheadStyle,
    ...props.theadStyle
  }))

  /**
   * 计算后的行样式
   * @description 合并默认行样式和用户自定义行样式
   */
  const computedRowStyle = computed(() => ({
    ...defaultRowStyle,
    ...props.rowStyle
  }))

  /**
   * 计算后的选中行样式
   * @description 合并默认选中行样式和用户自定义选中行样式
   */
  const computedSelectedRowStyle = computed(() => ({
    ...defaultSelectedRowStyle,
    ...props.selectedRowStyle
  }))

  /**
   * 计算行高度
   * @description 从样式中提取行高度，支持像素值和数字值
   */
  const computedRowHeight = computed(() => {
    const height = computedRowStyle.value.height
    if (typeof height === 'string' && height.endsWith('px')) {
      return parseInt(height.replace('px', ''))
    }
    return typeof height === 'number' ? height : 43
  })

  // 移除了 scrollbarProps，因为自定义虚拟列表使用原生滚动条

  /**
   * 计算后的表格数据
   * @description 为每行数据添加唯一key，优先使用id，否则使用索引
   */
  const contentListComputed = computed(() => {
    return props.contentList.map((item, index) => ({
      ...item,
      key: item.id ? item.id : index,
      id: item.id ? item.id : index // 确保每行都有唯一的id
      // key: item.id ? item.id : index
    }))
  })

  /**
   * 点击行事件处理
   * @param event 鼠标事件
   * @param item 行数据
   * @param index 行索引
   */
  const clickItem = (event: MouseEvent, item: any, index: number) => {
    if (props.clickable) {
      const newSelectedId = item.id !== selectedId.value ? item.id : null
      selectedId.value = newSelectedId
      emit('update:selectedId', newSelectedId)
      emit('clickItem', event, item, index)
    }
  }

  /**
   * 处理滚动事件
   * @param event 滚动事件
   */
  const handleScroll = (event: Event) => {
    emit('scroll', event)
  }

  /**
   * 滚动到指定位置
   * @param options 滚动选项
   */
  const scrollTo = (options: { top?: number; index?: number; behavior?: ScrollBehavior }) => {
    if (virtualListRef.value) {
      virtualListRef.value.scrollTo(options)
    }
  }

  /**
   * 获取当前选中的ID
   * @returns 选中的行ID
   */
  const getSelectedId = () => selectedId.value

  /**
   * 设置选中的ID
   * @param id 要选中的行ID
   */
  const setSelectedId = (id: string | number | null) => {
    selectedId.value = id
    emit('update:selectedId', id)
  }

  /**
   * 清除选中状态
   */
  const clearSelection = () => {
    setSelectedId(null)
  }

  /**
   * 滚动到顶部
   */
  const scrollToTop = () => {
    scrollTo({ top: 0, behavior: 'smooth' })
  }

  /**
   * 滚动到底部
   */
  const scrollToBottom = () => {
    if (virtualListRef.value && props.contentList) {
      virtualListRef.value.scrollToItem(props.contentList.length - 1, 'smooth')
    }
  }

  // 暴露组件方法和属性
  defineExpose({
    scrollTo,
    getSelectedId,
    setSelectedId,
    clearSelection,
    scrollToTop,
    scrollToBottom,
    virtualListRef,
    virtualTableContainerRef
  })
</script>

<style lang="scss" scoped>
  .virtual-table-container {
    display: flex;
    flex-direction: column;
    gap: v-bind('props.theadMarginBottom');
    height: v-bind('props.tableHeight');
    color: #ffffff;
    .table-header {
      flex-shrink: 0;
      width: 100%;
      .tr {
        display: flex;
        align-items: center;
        width: 100%;
        height: 100%;
      }
      .th {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 8px;
        overflow: hidden;
        text-align: center;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    .virtual-content-container {
      flex: 1;
      overflow: hidden;
      .empty-state {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        .empty-text {
          font-size: 16px;
          color: #999999;
          text-align: center;
        }
      }
    }
    .virtual-row-wrapper {
      box-sizing: border-box;
      width: 100%;
        .tr {
          display: flex;
          align-items: center;
          width: 100%;
          height: 100%;
          border: 1px solid rgb(85 134 167 / 30%);
          border-radius: 4px;
          &.clickable {
            cursor: pointer;
            user-select: none;
            transition: all 0.2s ease;
            &:hover {
              opacity: 0.9;
            }
          }
          &.footer-row {
            padding: 0 10px;
            font-weight: 500;

            // background: linear-gradient(90deg, rgb(18 141 255) 0%, rgb(18 141 255) 50%, rgb(3 216 255) 100%);
            background: #083c68;
          }
        .td {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 0 8px;
          overflow: hidden;
          text-align: center;
          white-space: nowrap;
          .ellipsis-text {
            width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
        }
      }
    }
  }
</style>
