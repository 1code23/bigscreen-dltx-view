/*
 * @Author: wangjialing wangjialing@suitbim.com
 * @Date: 2024-04-30 10:17:18
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-05 09:48:25
 * @FilePath: \bigscreen-pddd\src\utils\lib.ts
 * @Description:封装Hooks，Provide，Store等
 *
 */
import { ref } from 'vue'

import { BusEnum } from './bus/index'
import * as api from '@/api/index.js'
// import EngineController from '@/components/BimEngine/index'
// import { usePopWindow } from '@/hooks/usePopWindow/index.ts'
import useTest from '@/hooks/useTest.js'
// import useUe from '@/hooks/useUE/index.js'
import useStore from '@/store/index.js'
import * as utils from '@/utils/index'
import * as coordinate from '@/utils/map/coordinate'
import { provideTools } from '@/utils/provideMap.js'
import { usePopWindow } from 'znyg-frontend-common'

const lib = {
  /**
   * @description: Pinia
   */
  store: () => useStore(),
  /**
   * @description: UE引擎相关
   */
  // ue: () => useUe(),
  /**
   * @description: EventBus统一管理
   */
  busEnum: BusEnum,
  /**
   * @description: provide,inject统一管理
   */
  provideTools,
  /**
   * @description: 接口
   */
  api,
  /**
   * @description: 公用方法
   */
  utils,
  /**
   * @description: 地图图层列表 (全局管理)
   */
  overlayList: ref([] as any[]),
  /**
   * @description: 设置定向图层（通过配置项中的 tag 自动分组管理）
   * @param overlays 图层数组，每个项需包含 tag 属性
   */
  setOverlaysByTag: (overlays: any[]) => {
    // 1. 获取本次数据中涉及的所有 tag
    const incomingTags = [...new Set(overlays.map((item) => item.tag).filter(Boolean))]

    // 2. 从全局列表中移除匹配这些 tag 的旧数据
    const remainingOverlays = lib.overlayList.value.filter((item: any) => !incomingTags.includes(item._tag))

    // 3. 处理新数据，注入 _tag 和 唯一 _id
    const processedNewOnes = overlays.map((item: any) => {
      const tag = item.tag || 'default'
      const _id = item.id || item._id || `${tag}_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`

      const newItem = { ...item }

      // 使用 defineProperty 定义不可枚举属性，解决 Vue 渲染警告
      Object.defineProperty(newItem, '_tag', { value: tag, enumerable: false, writable: true })
      Object.defineProperty(newItem, '_id', { value: _id, enumerable: false, writable: true })

        // 拦截 click 和 onClick，注入当前项数据
        ;['click', 'onClick'].forEach((evtName) => {
          if (typeof item[evtName] === 'function') {
            newItem[evtName] = (e: any) => item[evtName](e, newItem)
          }
        })
      return newItem
    })

    // 4. 合并并更新
    lib.overlayList.value = [...remainingOverlays, ...processedNewOnes]
  },
  /**
   * @description: 更新单个覆盖物的属性并触发地图重绘
   * @param id 覆盖物的 _id
   * @param modifier 更新函数或更新对象
   */
  updateOverlayById: (id: string, modifier: (item: any) => void) => {
    const index = lib.overlayList.value.findIndex(item => item._id === id)
    if (index > -1) {
      modifier(lib.overlayList.value[index])
      // 关键：通过展开运算符触发数组引用的改变，从而通知地图组件重绘
      lib.overlayList.value = [...lib.overlayList.value]
    }
  },
  /**
   * @description: 根据 ID 清除单个覆盖物
   */
  clearOverlayById: (id: string) => {
    lib.overlayList.value = lib.overlayList.value.filter((item: any) => item._id !== id)
  },
  /**
   * @description: 清除定向图层
   * @param tag 标识符，不传则清除全部
   */
  clearOverlaysByTag: (tag?: string) => {
    if (tag) {
      lib.overlayList.value = lib.overlayList.value.filter((item: any) => item._tag !== tag)
    } else {
      lib.overlayList.value = []
    }
  },
  useTest: () => useTest(),
  /**
   * @description: 弹出框方法
   */
  usePopWindow: () => usePopWindow(),
  /**
   * @description: BMap实例，官方文档：https://yue1123.github.io/vue3-baidu-map-gl/
   */
  znMap: null,
  mapv: null,
  /**
   * @description: 地图初始化状态
   */
  mapInitialized: false,
  /**
   * @description: 地图初始化完成回调列表
   */
  mapInitCallbacks: [] as Array<(mapv: any) => void>,
  /**
   * @description: 注册地图初始化完成回调
   */
  onMapInit: (callback: (mapv: any) => void) => {
    if (lib.mapInitialized && lib.mapv) {
      callback(lib.mapv)
    } else {
      lib.mapInitCallbacks.push(callback)
    }
  },
  /**
   * @description: 触发地图初始化完成事件
   */
  triggerMapInit: (mapv: any) => {
    lib.mapv = mapv
    lib.mapInitialized = true
    lib.mapInitCallbacks.forEach(callback => callback(mapv))
    lib.mapInitCallbacks = []
  },
  /**
   * @description: 重置地图状态（用于页面刷新时清理）
   */
  resetMapState: () => {
    lib.mapv = null
    lib.znMap = null
    lib.mapInitialized = false
    lib.mapInitCallbacks = []
    lib.overlayList.value = []
    console.log('地图状态已重置')
  },
  /**
   * @description: 坐标转换
   */
  coordinate: coordinate
}

export default lib
