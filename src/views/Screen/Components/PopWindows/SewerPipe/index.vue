<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 10:48:14
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\SewerPipe\index.vue
 * @LastEditTime: 2026-02-06 14:38:57
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="SewerPipePop">
    <!-- 污水管道 -->
    <img src="@/assets/images/popImg/pop1.png">
    <backgroundCon class="bgCon" @close="close">
      <template #content>
      </template>
    </backgroundCon>
  </div>
</template>

<script setup lang="ts">
import backgroundCon from '@/views/Screen/Components/PopWindows/Components/backgroundCon/index.vue'
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  closePopWindow: {
    type: Function,
    default: () => {}
  }
})
const close = () => {
  props.closePopWindow()
}
</script>

<style scoped lang="scss">
.SewerPipePop{
  position: relative;
  width: 278px;
  height: 480px;
  background: url('@/assets/images/popImg/pop1.png') no-repeat center;
  .bgCon{
    position: absolute;
    width: 100%;
    top: 0;
  }
}
</style>
