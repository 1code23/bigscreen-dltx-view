<template>
  <div class="main-panel">
    <RoadRisk />
    <RoadPatrol />
  </div>
</template>

<script setup>
  import RoadPatrol from './RoadPatrol/index.vue'
  import RoadRisk from './RoadRisk/index.vue'
</script>

<style lang="scss" scoped>
  .main-panel {
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    @extend .scroll-bar-style;
  }
</style>
