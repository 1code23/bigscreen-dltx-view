<!--
 * @Author: lugege 2307332659@qq.com
 * @Date: 2025-10-27 09:12:48
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-04 15:06:39
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenBottom\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div :class="`ScreenBottom justify-center ${screen.activePage}`">
    <div class="screen-bottom-main justify-between">
      <div class="screen-botom-item" :class="{ active: item.isActive }" v-for="(item, index) in state.list" :key="index" @click="handleClick(item, index)">
        <!-- <img :src="getAssetsFile(`ScreenBottom/${item.code}.png`)" /> -->
        <div class="screen-botom-item-text">
          {{ item.name }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { reactive } from 'vue'

  import useStore from '@/store'
  import { getAssetsFile } from '@/utils/index'

  const { screen } = useStore()
  const state = reactive({
    list: [
      // { name: '首页', isActive: true, code: 'MainPanel' }
    ]
  })

  // methods
  const handleClick = (item, index) => {
    state.list.forEach((itemCon, indexCon) => {
      itemCon.isActive = index === indexCon
    })
    screen.setActivePage(item.code)
  }
</script>

<style lang="scss" scoped>
  .ScreenBottom {
    position: absolute;
    bottom: 0;
    left: 50%;
    z-index: 999;
    width: 624px;
    height: 55px;
    color: #ffffff;
    // background: url('@/assets/ScreenBottom/bg.png') no-repeat center;
    // background-size: 100% 100%;
    transform: translateX(-50%);
    .screen-bottom-main {
      display: flex;
      align-items: center;
      width: 624px;
      height: 55px;
      padding: 0 90px;
      .screen-botom-item {
        display: flex;
        align-items: center;
        width: 118px;
        height: 33px;
        padding: 0 15px;
        cursor: pointer;
        // background: url('@/assets/ScreenBottom/btnBg.png') no-repeat center;
        background-size: 100% 100%;
        img {
          width: 17px;
          height: 17px;
        }
        &-text {
          flex: 1;
          height: 100%;
          font-family: Alibaba-PuHuiTi-R, Alibaba-PuHuiTi;
          font-size: 16px;
          font-weight: normal;
          line-height: 33px;
          color: #bbdfff;
          text-align: center;
        }
        &.active {
          // background: url('@/assets/ScreenBottom/btnBgSelected.png') no-repeat center;
          img {
            width: 17px;
            height: 17px;
          }
          .screen-botom-item-text {
            font-size: 16px;
            line-height: 33px;
            color: #ffffff;
          }
        }
      }
    }
  }
</style>
