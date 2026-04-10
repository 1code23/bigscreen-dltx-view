<template>
  <div class="ScreenRight" :class="[activePage]">
    <component :is="activePage"></component>
  </div>
</template>

<script>
  import MainPanel from '@/views/Screen/ScreenRight/Components/Main.vue'
  export default {
    name: 'ScreenRight',
    components: { MainPanel }
  }
</script>
<script setup>
  import { computed } from 'vue'

  import useStore from '@/store'

  const { screen } = useStore()

  const props = defineProps({
    showRight: {
      type: Boolean,
      default: true
    }
  })

  const activePage = computed(() => {
    if (screen.activePage === 'Overview') {
      return 'MainPanel'
    }
    return screen.activePage
  })

  const width = computed(() => {
    return '0px'
  })
</script>
<style lang="scss" scoped>
  .ScreenRight {
    z-index: 10;
    box-sizing: border-box;
    width: $screen-right-width;
    height: $screen-right-height;
    padding: 0 !important; // 强制设为0，确保对齐
    margin-right: calc(-#{$screen-right-width} + v-bind('width'));
    overflow-x: hidden;
    pointer-events: auto;
    background: none;
  }
</style>
