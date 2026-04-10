<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 11:01:54
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\Components\backgroundCon\index.vue
 * @LastEditTime: 2026-02-06 15:03:36
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="backgroundConPop">
    <div class="pop-window-title">
      <slot name="title"></slot>
      <span class="closeIcon" @click="close"></span>
      <!-- <img class="closeIcon" src="@/assets/images/popWindows/closePopWindow.png"> -->
    </div>
    
    <div class="content">
      <slot name="content"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const emits = defineEmits(['close'])
const close = ()=>{
  emits('close')
}
</script>

<style scoped lang="scss">
.backgroundConPop{
  .pop-window-title{
    height: 38px;
    cursor: move;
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
  .content{}
}
</style>
