
<template>
  <div class="AccidentCasePop">
    <img src="@/assets/images/popImg/pop3.png">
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
.AccidentCasePop{
  position: relative;
  width: 278px;
  height: 600px;
  background: url('@/assets/images/popImg/pop3.png') no-repeat center;
  .bgCon{
    position: absolute;
    width: 100%;
    top: 0;
  }
}
</style>
