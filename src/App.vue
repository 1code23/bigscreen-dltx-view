<template>
  <router-view />
</template>
<script>
  export default {
    name: 'App'
  }
</script>
<script setup>
  import lib from './utils/lib.ts'
  window._lib = lib
</script>
<style lang="scss">
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    list-style: none;

    user-select: none;
  }
  #streamingVideo,
  .app-container {
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .app-content {
    position: absolute;
    inset: 0;
    z-index: 1;
  }
</style>
