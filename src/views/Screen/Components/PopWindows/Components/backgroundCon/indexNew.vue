<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 11:01:54
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\Components\backgroundCon\indexNew.vue
 * @LastEditTime: 2026-02-06 15:34:08
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="backgroundConPop">
    <div class="pop-window-title">
      <!-- <slot name="title"></slot> -->
       <span class="title">{{title}}</span>
      <!-- <span class="closeIcon" @click="close"></span> -->
      <img class="closeIcon" @click="close" src="@/assets/images/popWindows/closePopWindow.png">
    </div>
    
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})
const emits = defineEmits(['close'])
const close = ()=>{
  emits('close')
}
</script>

<style scoped lang="scss">
.backgroundConPop{
  border:1px solid #056979;
  .pop-window-title{
    height: 38px;
    line-height: 38px;
    cursor: move;
    background: linear-gradient( 90deg, #01BCBC 0%, rgba(1,188,188,0) 100%), rgba(65,255,255,0.05);
    box-shadow: 0px 5px 3px 0px rgba(19,143,143,0.22);
    border-radius: 0px 0px 0px 0px;
    border: 1px solid;
    border-image: linear-gradient(90deg, rgba(31, 242, 255, 1), rgba(31, 242, 255, 0.09)) 1 1;
    padding-left: 20px;
    .title{
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: bold;
      font-size: 16px;
      color: #FFFFFF;
      text-align: left;
      font-style: normal;
      text-transform: none;
    }
    .closeIcon{
      position: absolute;
      display: inline-block;
      width: 15px;
      height: 15px;
      right: 16px;
      top:10px;
      cursor: pointer;
    }
  }
  .content{
    // background: linear-gradient( 180deg, #01232A 0%, rgba(13,67,79,0.95) 48.59%, rgba(1,35,42,0.9) 100%);
    // border-radius: 0px 0px 0px 0px;
    background: rgba(9, 55, 66,0.8);
    border: 1px solid rgba(0,206,234,0.7);
    padding:0 20px;
  }
}
</style>
