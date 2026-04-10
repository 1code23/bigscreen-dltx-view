<template>
  <div class="com-title-box" :style="{ width: width }">
    <!-- 1. 标题区域 -->
    <div class="module-title">
      <span class="title-text">{{ title }}</span>
      <div class="extra-slot">
        <slot name="extra"></slot>
      </div>
    </div>

    <!-- 2. 内容区域 -->
    <div class="module-container" :style="{ height: contentHeight, padding: padding }">
      <div class="module-content">
        <slot></slot>
      </div>
      <!-- 装饰线：右侧线从上往下变亮 -->
      <div class="border-line-v"></div>
      <!-- 装饰线：底部线从左往右变亮 -->
      <div class="border-line-h"></div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: '标题'
    },
    width: {
      type: String,
      default: '100%'
    },
    contentHeight: {
      type: String,
      default: 'auto'
    },
    padding: {
      type: String,
      default: '0'
    }
  })
</script>

<style lang="scss" scoped>
  .com-title-box {
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;

    .module-title {
      width: 100%;
      height: 36px;
      padding: 0 10px 0 45px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: url('@/assets/ComImg/comTitle.png') no-repeat;
      background-size: 100% 100%;
      box-sizing: border-box;
      z-index: 2;

      .title-text {
        font-family: YouSheBiaoTiHei;
        font-size: 22px;
        color: #f4fcff;
        line-height: 36px;
        letter-spacing: 4px;
        text-shadow: 0px 2px 4px rgba(0, 0, 0, 0.5);
        white-space: nowrap;
      }
    }

    .module-container {
      position: relative;
      box-sizing: border-box;
      // 背景渐变：从上到下逐渐变亮 (上深下浅)
      background: linear-gradient(180deg, rgba(1, 35, 42, 0.1) 0%, rgba(13, 67, 79, 0.2) 50%, rgba(24, 97, 113, 0.6) 100%);

      .module-content {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
      }

      .border-line-v {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 1px;
        // 右边框：从上往下逐渐变亮 (上暗下亮)
        background: linear-gradient(180deg, rgba(1, 205, 211, 0) 0%, rgba(1, 205, 211, 1) 100%);
        z-index: 10;
      }

      .border-line-h {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 1px;
        // 底边框：从左往右逐渐变亮 (左暗右亮)
        background: linear-gradient(90deg, rgba(1, 205, 211, 0) 0%, rgba(1, 205, 211, 1) 100%);
        z-index: 10;
      }
    }
  }
</style>
