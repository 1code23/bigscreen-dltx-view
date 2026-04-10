<template>
  <div class="TwoTitleCom">
    <span class="title-text">
      {{ title }}
    </span>
    <span class="right-con">
      <slot name="extra"></slot>
    </span>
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
.TwoTitleCom{
  // position: relative;
  background: url('@/assets/images/Components/TwoTitleBg.png') no-repeat center;
  margin: 10px 0;
  padding-left:30px;
  height: 35px;
  font-family: Microsoft YaHei, Microsoft YaHei;
  font-weight: bold;
  font-size: 16px;
  color: #FFFFFF;
  text-align: left;
  font-style: normal;
  text-transform: none;
  // display: flex;
  // align-items: center;
  // justify-content: space-between;
  .right-con{
    float:right
  }
}
</style>
