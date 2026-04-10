<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-06 10:45:26
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\Components\PopWindows\LandslideWarning\index.vue
 * @LastEditTime: 2026-02-06 16:55:28
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="LandslideWarningPop">
    <!-- 塌陷预警弹窗 -->
    <!-- <img src="@/assets/images/popImg/pop4.png"> -->
    <backgroundCon title="塌陷预警" class="bgCon" @close="close">
      <template #content>
        <TopTitle title="基本信息"></TopTitle>
        <RowItem title="道路名称">
          <template #text>黄杉木店路</template>
        </RowItem>
        <RowItem title="路段名称">
          <template #text>xxx路段</template>
        </RowItem>
        <RowItem title="车道类型">
          <template #text>xxx类型</template>
        </RowItem>
        <RowItem title="车道编号">
          <template #text>xxx编号</template>
        </RowItem>
        <RowItem title="验证结果">
          <template #text>xxx</template>
        </RowItem>

        <RowItem title="病害顶深">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="病害底深">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="病害尺寸">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="预警等级">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="病害图片" :isShowBorderBottom="false">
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
.LandslideWarningPop{
  position: relative;
  width: 278px;
  height: 480px;
  // background: url('@/assets/images/popImg/pop4.png') no-repeat center;
  .bgCon{
    position: absolute;
    width: 100%;
    top: 0;
  }
}
</style>
