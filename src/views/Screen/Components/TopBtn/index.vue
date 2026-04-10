<template>
  <div class="top-btn-components">
    <div class="tab-box">
      <div class="tab-item" v-for="item in tabCon" :key="item.code"  @click="handleTabClick(item)">
        {{ item.name }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const emits = defineEmits(['handleTabClick'])
  // const tabCon = ref([
  //   {
  //     name:'病害分布',
  //     code:1
  //   },{
  //     name:'病害风险等级',
  //     code:2
  //   }
  // ])
  const tabCon = defineModel('tabCon')
  const handleTabClick = (item:any)=>{
    emits('handleTabClick', item)
  }
</script>

<style scoped lang="scss">
.top-btn-components {
  .tab-box {
    display: flex;
    align-items: center;
    gap:10px;
    .tab-item{
      cursor: pointer;
      border-radius: 4px;
      height: 23px;
      line-height: 23px;
      padding: 0 5px;
      background: linear-gradient(0deg, #0193DD 0%, #005075 100%);
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #FFFFFF;
      text-align: center;
      font-style: normal;
      text-transform: none;
    }
  }
}
</style>
