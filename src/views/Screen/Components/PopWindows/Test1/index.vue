<template>
  <div class="test-pop-window">
    <div class="test-pop-window-title">{{ title }}</div>
    <div class="test-pop-window-content">
      <div class="test-pop-window-content-item">
        <div class="test-pop-window-content-item-title">内容</div>
      </div>
    </div>
    <div class="close-btn" @click="close">关闭弹窗</div>
  </div>
</template>

<script setup lang="ts">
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
  .test-pop-window {
    background-color: #fff;
    .test-pop-window-title {
      cursor: move;
    }
  }
</style>
