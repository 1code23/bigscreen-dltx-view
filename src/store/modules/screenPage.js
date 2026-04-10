/*
 * @Description: 百度地图相关方法
 * @Autor: qian
 * @Date: 2023-06-19 17:53:37
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-04 13:33:30
 */
import moment from 'moment'

import { defineStore } from 'pinia'
const useScreenPageStore = defineStore('screenPage', {
  state: () => ({
    activePage: 'MainPanel', // MainPanel  首页
    mapType: 'BMAP_NORMAL_MAP', // 默认地图类型 BMAP_NORMAL_MAP:百度地图 BMAP_SATELLITE_MAP:百度卫星地图
    dateRange: null, // 全局日期范围 [string, string] | null
    selectedGranularity: 'month' // 全局时间粒度 'day' | 'week' | 'month'
  }),
  getters: {
    // 获取格式化的日期范围
    getFormattedDateRange: (state) => {
      if (!state.dateRange) return null
      return {
        startTime: state.dateRange[0],
        endTime: state.dateRange[1]
      }
    }
  },
  actions: {
    // 当前激活的菜单
    setActivePage(activePage) {
      if (activePage != 'Inspect') {
        this.InspectionSeconeMenu = ''
      }
      this.activePage = activePage
    }
  }
})

export default useScreenPageStore
