<template>
  <div class="RoadPatrolCardConItem">
    <div class="row1">
      <span :class="`number ${itemCon?.color}`">{{ itemCon.number }}</span>
      <span class="unit">{{ itemCon?.unit }}</span>
    </div>
    <img src="@/assets/images/ScreenLeft/RoadPatrol/cardLine.png"/>
    <div class="text">
      {{ itemCon?.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  itemCon:{
    type:Object,
    default:()=>{}
  }
})
</script>

<style scoped lang="scss">
.RoadPatrolCardConItem{
  width: 124px;
  height: 80px;
  display: inline-block;
  background: url('@/assets/images/ScreenLeft/RoadPatrol/cardBg.png') no-repeat center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  .row1{
    text-align: center;
    padding-top: 10px;
    .number{
      font-family: DIN Alternate, DIN Alternate;
      font-weight: bold;
      font-size: 20px;
      line-height: 20px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      &.red{
        color: #FF1616;
      }
      &.orange{
        color: #FFD416;
      }
      &.green{
        color: #16FF39;
      }
    }
    .unit{
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 12px;
      color: #FFFFFF;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
  >img{
    display: block;
    margin: 0 auto;
  }
  .text{
    text-align: center;
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #FFFFFF;
    font-style: normal;
    text-transform: none;
  }
}
</style>
