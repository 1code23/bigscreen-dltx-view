import { commonApi } from '@/api'
import { defineStore } from 'pinia'
const useDictionary = defineStore('dictionary', {
  state: () => ({
    fileUrl: '', // 文件前缀url
    // #region 大图预览
    showBigImgList: [],
    showBigImgInitialIndex: 0, // 大图预览初始下标
    // #endregion 大图预览
    dictMap: {}
  }),
  getters: {
    fileUrlGetter: (state) => state.fileUrl,
    dictMapGetter: (state) => state.dictMap
  },
  actions: {
    // #region 大图预览
    DIALOG_IMG(params, index = 0) {
      // eslint-disable-next-line @typescript-eslint/no-this-alias
      const state = this
      state.showBigImgList = params
      state.showBigImgInitialIndex = index
    },
    async setDictMap() {
      const res = await commonApi.getDictMap({})
      if (res.success) {
        this.dictMap = res.result
      }
    },
    async setFileUrl() {
      const res = await commonApi.getServerUrl({})
      if (res.success) {
        this.fileUrl = res.result
      }
    }
  }
})

export default useDictionary
