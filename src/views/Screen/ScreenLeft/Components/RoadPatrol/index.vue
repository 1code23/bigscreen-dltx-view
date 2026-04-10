<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-04 16:10:20
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenLeft\Components\RoadPatrol\index.vue
 * @LastEditTime: 2026-02-05 15:34:44
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="RoadPatrolBox">
    <ComTitleBox title="道路塌陷隐患风险诊断" content-height="382px">
      <div class="content-wrapper">
        <CardCon></CardCon>
        <TwoTitle title="雷达探测">
          <template #extra>
            <span> 2 </span>
            <span class="extra-text">次</span>
          </template>
        </TwoTitle>
        <div class="cardCon">
          <!-- <img src="@/assets/images/ScreenLeft/RoadPatrol/oneEcharts.png"/> -->
           <RadarDetection></RadarDetection>
        </div>
        <TwoTitle title="日常巡检">
          <template #extra>
            <span> 2 </span>
            <span class="extra-text">次</span>
          </template>
        </TwoTitle>
        <CardConBottom/>
      </div>
    </ComTitleBox>
  </div>
</template>

<script setup lang="ts">
  import ComTitleBox from '@/views/Screen/Components/ComTitleBox/index.vue'
  import TwoTitle from '@/views/Screen/Components/TwoTitle/index.vue'
  import CardCon from './Components/CardCon/index.vue'
  import CardConBottom from './Components/CardConBottom/index.vue'
  import RadarDetection from  './Components/RadarDetection/index.vue'//雷达探测
</script>
<style scoped lang="scss">
.RoadPatrolBox {
  .content-wrapper {
    padding: 0 15px;
    .extra-text {
      font-family: 'Microsoft YaHei', 'Microsoft YaHei';
      font-size: 12px;
      font-style: normal;
      font-weight: 400;
      color: #afdafd;
      text-align: left;
      text-transform: none;
    }
    .cardCon {
      text-align: center;
    }
  }
}
</style>