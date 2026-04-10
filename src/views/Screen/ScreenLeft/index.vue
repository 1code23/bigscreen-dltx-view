<!--
 * @Description: 大屏左侧组件
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-04 14:34:40
-->
<template>
  <div class="ScreenLeft" :class="[activePage]">
    <component :is="activePage"></component>
  </div>
</template>

<script>
  import MainPanel from '@/views/Screen/ScreenLeft/Components/Main.vue'
  export default {
    name: 'ScreenLeft',
    components: { MainPanel }
  }
</script>
<script setup>
  import { computed } from 'vue'

  import useStore from '@/store'
  const { screen } = useStore()

  const activePage = computed(() => {
    if (screen.activePage === 'Overview') {
      return 'MainPanel'
    }
    return screen.activePage
  })
</script>
<style lang="scss" scoped>
  .ScreenLeft {
    z-index: 10;
    box-sizing: border-box;
    width: $screen-left-width;
    height: $screen-left-height;
    margin-left: -$screen-left-width;
    padding: 0;
    pointer-events: auto;
    background: none;
  }
</style>
