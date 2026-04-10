<template>
  <div class="main-panel">
    <DiseaseAnalysis />
    <CollapseWarning />
    <AccidentCase />
  </div>
</template>

<script setup>
  import AccidentCase from './AccidentCase/index.vue'
  import CollapseWarning from './CollapseWarning/index.vue'
  import DiseaseAnalysis from './DiseaseAnalysis/index.vue'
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
