
<template>
  <div class="AccidentCasePop">
    <!-- <img src="@/assets/images/popImg/pop3.png"> -->
    <backgroundCon title="塌陷事故" class="bgCon" @close="close">
      <template #content>
        <TopTitle title="事故位置"></TopTitle>
        <RowItem title="道路名称">
          <template #text>黄杉木店路</template>
        </RowItem>
        <RowItem title="路段名称">
          <template #text>xxx路段</template>
        </RowItem>
        <TopTitle title="事故位置"></TopTitle>
        <RowItem title="塌陷面积">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="塌陷长度">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="塌陷宽度">
          <template #text>xxx</template>
        </RowItem>
        <RowItem title="塌陷深度">
          <template #text>xxx</template>
        </RowItem>
        <TopTitle title="事故原因">
        <RowItem title="原因">
          <template #text>降雨</template>
        </RowItem>
        </TopTitle>
        <TopTitle title="事故说明"></TopTitle>
        <RowItem title="说明">
          <template #text>事故原因说明描述</template>
        </RowItem>
        <TopTitle title="现场图片"></TopTitle>
        <RowItem title="现场图片" :isShowBorderBottom="false">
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
.AccidentCasePop {
  position: relative;
  width: 278px;
  height: 600px;

  // background: url('@/assets/images/popImg/pop3.png') no-repeat center;
  .bgCon {
    position: absolute;
    top: 0;
    width: 100%;
  }
}
</style>
