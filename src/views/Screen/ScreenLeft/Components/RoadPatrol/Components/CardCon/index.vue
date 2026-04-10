<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-05 15:13:33
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenLeft\Components\RoadPatrol\Components\CardCon\index.vue
 * @LastEditTime: 2026-02-05 15:17:09
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="RoadPatrolCardCon">
    <itemCon v-for="(item,index) in tabConList" :key="index" :itemCon="item"></itemCon>
  </div>
</template>

<script setup lang="ts">
import itemCon from './item.vue'
const tabConList = ref([
  {
    name:"高风险路段",
    number:'12.36',
    unit:'km',
    color:'red'
  },{
    name:"中风险路段",
    number:'25.21',
    unit:'km',
    color:'orange'
  },{
    name:"低风险路段",
    number:'56.89',
    unit:'km',
    color:'green'
  }
])
</script>

<style scoped lang="scss">
.RoadPatrolCardCon{
  display: flex;
  align-items: center;
  justify-content: center;
  gap:10px;
}
</style>
