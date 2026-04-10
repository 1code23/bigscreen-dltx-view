<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 10:47:18
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\WaterDrainagePipe\index.vue
 * @LastEditTime: 2026-02-06 17:04:41
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="waterDrainagePipePop">
    <!-- 雨水管道 -->
    <!-- <img src="@/assets/images/popImg/pop1.png"> -->
    <backgroundCon title="资产" class="bgCon" @close="close" >
      <template #content>
        <TopTitle title="基本信息"></TopTitle>
        <RowItem title="资产名称">
          <template #text>{{data?.name}}</template>
        </RowItem>
        <RowItem title="所属道路">
          <template #text>xxx路</template>
        </RowItem>
        <RowItem title="所属路段">
          <template #text>xxx路段</template>
        </RowItem>
        <RowItem title="专业类型">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="主管材质">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="主管直径">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="连管材质">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="连管直径">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="连管长度">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="资产图片" :isShowBorderBottom="false">
          <template #text>
            <img src="@/assets/images/popWindows/imageIcon.png"/>
          </template>
        </RowItem>
      </template>
    </backgroundCon>
  </div>
</template>

<script setup lang="ts">
import backgroundCon from '@/views/Screen/Components/PopWindows/Components/backgroundCon/indexNew.vue'
import RowItem from '@/views/Screen/Components/PopWindows/Components/RowItem/index.vue'
import TopTitle from  '@/views/Screen/Components/PopWindows/Components/TopTitle/index.vue'
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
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
.waterDrainagePipePop{
  position: relative;
  width: 278px;
  height: 480px;
}
</style>
