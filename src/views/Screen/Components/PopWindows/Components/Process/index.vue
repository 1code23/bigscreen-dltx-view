<template>
  <div class="process-con">
    <div class="process-item" v-for="(item, index) in visibleSteps" :key="index">
      <div class="process-item-title" :class="item.bg">
        {{ item.title }}
        <br />
        <span style="display: inline-block; width: 200px;margin-top: 5px;font-size: 24px;">{{ time(index) }}</span>
      </div>
      <div class="arrows" v-if="index !== visibleSteps.length - 1" :style="{ top: item.arrows }"></div>
      <div class="line" v-if="index !== visibleSteps.length - 1" :style="{ height: item.line }"></div>
    </div>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import moment from 'moment'
  const props = defineProps({
    resultValue: {
      type: Object,
      default: () => {}
    }
  })
  const processData = [
    {
      title: '病害发现',
      bg: 'bg1',
      arrows: '288px',
      line: '298px'
    },
    {
      title: '病害派单',
      bg: 'bg2',
      arrows: '210px',
      line: '111px'
    },
    {
      title: '病害修复',
      bg: 'bg3',
      arrows: '0',
      line: '0'
    }
  ]
  const nowProcess = '病害修复'
  const visibleSteps = computed(() => {
    const ind = processData.findIndex((item) => item.title === nowProcess)
    return processData.slice(0, ind + 1)
  })
  const time = (index) => {
    let value = null
    index == 0
      ? (value = props.resultValue?.collectTime ? moment(props.resultValue?.collectTime).format('YYYY-MM-DD HH:mm:ss') : '--')
      : index == 1
      ? (value = props.resultValue?.dispatchDate ? moment(props.resultValue?.dispatchDate).format('YYYY-MM-DD HH:mm:ss') : '--')
      : index == 2
      ? (value = props.resultValue?.finishDate ? moment(props.resultValue?.finishDate).format('YYYY-MM-DD HH:mm:ss') : '--')
      : '--'
    return value
  }
</script>

<style lang="scss" scoped>
  .process-con {
    // width: 268px;
    // height: 824px;
    // width: 350px;
    // height: 1050px;
    padding: 48px 36px;
    background: url('@/assets/MapPopupWindow/diseaseProcessBg.png') no-repeat;
    background-size: 100% 100%;
    .process-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      .process-item-title {
        z-index: 2;

        // width: 195px;
        // height: 106px;
        width: 331px;
        height: 180px;
        font-family: 'Alibaba PuHuiTi';
        font-size: 28px;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        &.bg1 {
          padding-top: 20px;

          // line-height: 84px;
          background: url('@/assets/MapPopupWindow/bg1.png') no-repeat;
          background-size: 100% 100%;
        }
        &.bg2 {
          // line-height: 118px;
          padding-top: 20px;
          background: url('@/assets/MapPopupWindow/bg2.png') no-repeat;
          background-size: 100% 100%;
        }
        &.bg3 {
          // line-height: 118px;
          padding-top: 45px;
          background: url('@/assets/MapPopupWindow/bg3.png') no-repeat;
          background-size: 100% 100%;
        }
      }
      .arrows {
        position: absolute;
        top: 178px;
        left: 46%;
        z-index: 2;
        width: 25px;
        height: 24px;
        background: url('@/assets/MapPopupWindow/arrows.png') no-repeat;
        background-size: 100% 100%;
      }
      .line {
        z-index: 1;
        width: 12px;
        height: 180px;
        background: url('@/assets/MapPopupWindow/process.png') no-repeat;
        background-size: cover;
      }
    }
  }
</style>
