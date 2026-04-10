<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-04 17:05:56
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\TabBtn\index.vue
 * @LastEditTime: 2026-02-05 09:19:48
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="tab-btn-components">
    <div class="tab-box">
      <div class="tab-item" v-for="item in tabCon" :key="item.code" :class="{ active: item.code === activeTab }" @click="handleTabClick(item)">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emits= defineEmits(['handleTabClick'])
// const activeTab = ref('one')
const activeTab = defineModel('activeTab')
const tabCon = defineModel('tabCon')
// const tabCon = ref([
//   {
//     name:"病害识别",
//     code:'one'
//   },{
//     name:"病害验证",
//     code:'two'
//   },{
//     name:"病害风险等级",
//     code:'three'
//   }
// ])
const handleTabClick = (item:any)=>{
  activeTab.value = item.code
  emits('handleTabClick',item)
}
</script>

<style scoped lang="scss">
.tab-btn-components {
  .tab-box {
    display: flex;
    gap:16px;
    justify-content: center;
    .tab-item {
      box-sizing: border-box;
      height: 21px;

      // width: 100px;
      padding: 0 10px;
      font-family: 'Microsoft YaHei', 'Microsoft YaHei';
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 20px;
      color: #6e9fae;
      text-align: center;
      text-transform: none;
      cursor: pointer;
      background: url('@/assets/images/unactive.png');
      background-repeat: none;
      background-size: 100% 100%;

      // border: 1px solid #275f70;
      border-radius: 0;
      &.active {
        font-family: 'Microsoft YaHei', 'Microsoft YaHei';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
        color: #16ffec;
        text-align: center;
        text-transform: none;
        background: url('@/assets/images/active.png');
        background-repeat: none;
        background-size: 100% 100%;
      }
    }
  }
}
</style>
