<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 10:47:18
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\RainwaterDrainagePipe\index.vue
 * @LastEditTime: 2026-02-06 14:39:25
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="RainwaterDrainagePipePop">
    <!-- 雨水管道 -->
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
.RainwaterDrainagePipePop{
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
