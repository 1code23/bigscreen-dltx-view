<template>
  <div class="RoadPatrolCardConBottom">
    <ul>
      <li v-for="(item,index) in tableList" :key="index">
        <img :src="item.icon"/>
        <span class="name">{{ item.name }}</span>
        <span class="number">{{ item.number }}</span>
        <span class="unit">{{ item.unit }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import icon1 from '@/assets/images/ScreenLeft/RoadPatrol/icon1.png'
import icon2 from '@/assets/images/ScreenLeft/RoadPatrol/icon2.png'
const tableList = ref([
  {
    name:"沉陷",
    icon:icon1,
    number:5,
    unit:'处'
  },
  {
    name:"网裂",
    icon:icon2,
    number:7,
    unit:'次'
  }
])
</script>

<style scoped lang="scss">
.RoadPatrolCardConBottom{
  border:1px solid transparent;
  ul{
    display: flex;
    justify-content: space-around;
    align-items: center;
    li{
      display: flex;
      justify-content: center;
      align-items: center;
      color: #fff;
s      .name{
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: 400;
        font-size: 16px;
        line-height: 20px;
        text-align: center;
        font-style: normal;
        text-transform: none;
      }
      .number{
        font-family: DIN Alternate, DIN Alternate;
        font-weight: bold;
        font-size: 24px;
        color: #FFFFFF;
        text-align: left;
        font-style: normal;
        text-transform: none;
        padding-left: 10px;
      }
      .unit{
        font-family: Microsoft YaHei, Microsoft YaHei;
        padding-left: 4px;
        font-weight: 400;
        font-size: 12px;
        color: #25B7E8;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
    }
  }
}
</style>
