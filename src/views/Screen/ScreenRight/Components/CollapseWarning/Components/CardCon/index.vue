<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-05 10:47:30
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenRight\Components\CollapseWarning\Components\CardCon\index.vue
 * @LastEditTime: 2026-02-06 15:48:54
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="collapse-warning-card-con">
    <itemCon v-for="(item,index) in tabCon" :key="index" :itemCon="item"/>
  </div>
</template>

<script setup lang="ts">
import itemCon from './item.vue'
import readIcon from '@/assets/images/ScreenRight/CollapseWarning/redIcon.png'
import orangeIcon from '@/assets/images/ScreenRight/CollapseWarning/orangeIcon.png'
import yellowIcon from '@/assets/images/ScreenRight/CollapseWarning/yellowIcon.png'
const tabCon = ref([
  {
    name:"一级预警",
    icon:readIcon,
    class:'red',
    number:1
  },
  {
    name:"二级预警",
    icon:orangeIcon,
    class:'orange',
    number:1
  },
  {
    name:"三级预警",
    icon:yellowIcon,
    class:'yellow',
    number:1
  }
])
</script>

<style scoped lang="scss">
.collapse-warning-card-con {
  display: flex;
  gap:15px;
  justify-content: center;
  padding:18px 0
}
</style>
