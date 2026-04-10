<template>
  <div class="RadarDetectionCom">
    <EchartsItem :list="tabList" />
  </div>
</template>

<script setup lang="ts">
import EchartsItem from './echartsItem/index.vue'

const tabList = ref([
  {
    name:"高风险探测",
    value:50,
    color:'#E92323'
  },{
    name:"中风险探测",
    value:25,
    color:'#EDC32C'
  },{
    name:"低风险探测",
    value:10,
    color:'#34F050'
  }
])
</script>

<style scoped lang="scss">
.RadarDetectionCom {
  width: 100%;
  height: 90px;
}
</style>
