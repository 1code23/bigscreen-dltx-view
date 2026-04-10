<!--
 * @Description: 地图上方面板
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-04 11:22:28
-->
<template>
  <div class="ScreenMiddlePage">
    <MenuList></MenuList>
  </div>
</template>

<script setup lang="ts">
  import MenuList from './Components/MenuList/index.vue'
  import { computed } from 'vue'

  import useStore from '@/store'

  const { screen: screenStore } = useStore()

  const activePage = computed(() => {
    return screenStore.activePage
  })

  onMounted(() => {})
</script>
<style lang="scss" scoped>
  .ScreenMiddlePage {
    position: absolute;
    width: 100%;

    // height: 100%;
    height: calc(#{$screen-height} - #{$screen-top-height});
    pointer-events: none;
    > * {
      pointer-events: auto;
    }
  }
</style>
