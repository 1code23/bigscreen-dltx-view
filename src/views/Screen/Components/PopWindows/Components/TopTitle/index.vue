<template>
  <div class="top-title-pop">
    <img src="@/assets/images/popWindows/dotIcon.png"/>
    <span class="title">{{ title }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
.top-title-pop{
  display: flex;
  align-items: center;
  padding-top: 15px;
  margin-bottom: 10px;
  border-bottom: 1px solid #008080;
  .title{
    font-family: Microsoft YaHei, Microsoft YaHei;
    font-weight: bold;
    padding-left: 10px;
    font-size: 14px;
    color: #00F2FF;
    line-height: 20px;
    letter-spacing: 1px;
    text-align: center;
    font-style: normal;
    text-transform: none;
  }
}
</style>
