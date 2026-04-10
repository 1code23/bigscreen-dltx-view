<template>
  <div class="AccidentCaseSeverity">
    <ItemCon v-for="(item,index) in tabConList" :key="index" :itemCon="item"></ItemCon>
  </div>
</template>

<script setup lang="ts">
import ItemCon from './item.vue'
const tabConList = ref([
  {
    name:"一般",
    number:'100',
    unit:'条',
    class:'green'
  },{
    name:"较大",
    number:'30',
    unit:'条',
    class:'purple'

  },{
    name:"重大",
    number:'10',
    unit:'条',
    class:'orange'
  },{
    name:"特大",
    number:'5',
    unit:'条',
    class:'red'
  }
])
</script>

<style scoped lang="scss">
.AccidentCaseSeverity{
  display: flex;
  flex-wrap: wrap;
  gap:15px;
  justify-content: center;
}
</style>
