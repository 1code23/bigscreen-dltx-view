<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 15:11:48
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\Components\RowItem\index.vue
 * @LastEditTime: 2026-02-06 16:37:15
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="rowItemPop" :style="`border-bottom:${isShowBorderBottom ? '1px dashed #3E6454' : 'none'}`">
    <span class="name">
      {{ title }}
    </span>
    <span class="text">
      <slot name="text"></slot>
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  isShowBorderBottom: {
    type: Boolean,
    default: true
  }
})
</script>

<style scoped lang="scss">
.rowItemPop{
  display: flex;
  line-height: 28px;
  border-bottom: 1px dashed #3E6454;
  margin-bottom: 5px;
  .name{
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: 400;
    font-size: 14px;
    color: #BEDDFD;
    text-align: left;
    font-style: normal;
    text-transform: none;
    display: inline-block;
    width: 100px;
  }
  .text{
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: bold;
    font-size: 14px;
    color: #FFFFFF;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }
}
</style>
