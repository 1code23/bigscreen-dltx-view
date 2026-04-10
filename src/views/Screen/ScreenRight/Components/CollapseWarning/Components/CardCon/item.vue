<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-05 10:47:30
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenRight\Components\CollapseWarning\Components\CardCon\item.vue
 * @LastEditTime: 2026-02-05 11:04:41
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div :class="`collapse-warning-card-con-item ${itemCon?.class}`">
    <img :src="itemCon?.icon">
    <div class="right-con">
      <div class="title">{{ itemCon?.name }}</div>
      <div class="number">{{ itemCon?.number }}</div>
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
.collapse-warning-card-con-item{
  display: inline-flex;
  width: 120px;
  height: 56px;
  &.red{
    background: rgba(102, 24, 26, 0.3);
    border-radius: 0px 0px 0px 0px;
    border: 1px solid #FF4D4D;
    .right-con{
      .number{
        color: #FF4D4D;
      }
    }
  }
  &.orange{
    background: rgba(129, 46, 0,0.3);
    border-radius: 0px 0px 0px 0px;
    border: 1px solid #FF8A48;
    .right-con{
      .number{
        color: #FF8A48;
      }
    }
  }
  &.yellow{
    background: rgba(82, 78, 0,0.3);
    border-radius: 0px 0px 0px 0px;
    border: 1px solid #FFE648;
    .right-con{
      .number{
        color: #FFE648;
      }
    }
  }
  .right-con{
    padding-top: 10px;
    .title{
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #FFFFFF;
      // line-height: 14px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
    .number{
      font-family: DIN Alternate, DIN Alternate;
      font-weight: bold;
      font-size: 18px;
      
      line-height: 20px;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
  }
}
</style>
