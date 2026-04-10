<template>
  <div class="Screen" id="ScreenBox">
    <!-- <div class="app-container" id="player"></div> -->
    <!-- <BimEngine></BimEngine> -->

    <div class="screen-bg"></div>
    <ScreenMap class="screen-map"></ScreenMap>

    <div>
      <ScreenTop></ScreenTop>
      <div class="screen-movable-area">
        <ScreenLeft class="left-pannel" :class="{ show: showLeft }" />

        <div class="screen-movable-area-main" id="popUpRoot">
          <!-- <div class="show-hide-btn show-hide-btn-left" @click="handleHide('left')" v-if="showHideBtnLeft">
            <img :src="getAssetsFile(`ScreenMiddle/left${showLeft ? 'Hide' : 'Show'}.png`)" />
          </div>
          <div class="show-hide-btn show-hide-btn-right" @click="handleHide('right')" v-if="showHideBtnRight">
            <img :src="getAssetsFile(`ScreenMiddle/right${showRight ? 'Hide' : 'Show'}.png`)" />
          </div> -->
          <!-- <ScreenMiddlePage></ScreenMiddlePage> -->
        </div>
        <ScreenRight class="right-pannel" :class="{ show: showRight }" :show-right="showRight" />
      </div>
      <ScreenBottom></ScreenBottom>
    </div>
    <!-- 大图预览 -->
    <el-image-viewer v-if="storeDictionary.showBigImgList.length > 0" @close="closeViewer" :url-list="storeDictionary.showBigImgList" />
  </div>
</template>

<script lang="ts">
  export default {
    name: 'Screen'
  }
</script>
<script setup lang="ts">
  import { computed, onMounted, onUnmounted, provide, ref, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import { onKeyStroke } from '@vueuse/core'

  import ScreenBottom from './ScreenBottom/index.vue'
  import ScreenLeft from './ScreenLeft/index.vue'
  import ScreenMap from './ScreenMap/index.vue'
  import ScreenMiddlePage from './ScreenMiddlePage/index.vue'
  import ScreenRight from './ScreenRight/index.vue'
  import ScreenTop from './ScreenTop/index.vue'

  import useStore from '@/store'
  import { setToken } from '@/utils/auth'
  import { useBus } from '@/utils/bus/index.js'
  import { getAssetsFile } from '@/utils/index'

  const { screen } = useStore()
  const route = useRoute()
  const token = (route.query?.token as string) || ''
  setToken(token)

  // import { ElLoading } from 'element-plus'
  const { storeDictionary } = useStore()
  const showLeft = ref(true)
  const showRight = ref(false)
  const { registerMethod } = useBus('Screen')

  const showHideBtnLeft = computed(() => {
    return false
  })

  const showHideBtnRight = computed(() => {
    return false
  })

  setTimeout(() => {
    showLeft.value = true
    showRight.value = true
  }, 300)

  const handleHide = (leftOrRight, value = undefined) => {
    if (leftOrRight === 'left') {
      if (value === undefined) {
        showLeft.value = !showLeft.value
      } else {
        showLeft.value = value
      }
    } else {
      if (value === undefined) {
        showRight.value = !showRight.value
      } else {
        showRight.value = value
      }
    }
  }

  // 关闭 清空 大图预览
  const closeViewer = () => {
    storeDictionary.DIALOG_IMG([])
  }

  onMounted(() => {
    storeDictionary.setDictMap()
    storeDictionary.setFileUrl()
  })

  onUnmounted(() => {})
</script>
<style lang="scss" scoped>
  .Screen {
    position: relative;
    width: $screen-width;
    height: $screen-height;
    overflow: hidden;
    .screen-bg {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      width: 100%;
      height: 100%;
      pointer-events: none;
      background: url('@/assets/ComImg/bg.png') no-repeat center center;
      background-size: 100% 100%;
    }
    .screen-map {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }
    .screen-movable-area {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      display: flex;

      //padding: 0 24px;
      pointer-events: none;
      .screen-movable-area-main {
        position: relative;
        z-index: 5;
        flex: 1;
        height: 0;
        pointer-events: auto;
        background: red;
      }
      .left-pannel {
        transition: all 0.5s;
        &.show {
          margin-left: 31px;
        }
      }
      .right-pannel {
        transition: all 0.5s;
        &.show {
          margin-right: 31px;
        }
      }
    }
    .show-hide-btn {
      position: absolute;
      top: 464px;
      width: 24px;
      height: 80px;
      cursor: pointer;
      &.show-hide-btn-left {
        left: 0;
      }
      &.show-hide-btn-right {
        right: 0;
      }
    }
  }
</style>
<style>
  .q-dialog__backdrop {
    background: none !important;
  }
</style>
