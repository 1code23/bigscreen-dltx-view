<template>
  <div class="simple-bus-demo">
    <h2>🧩 简易方法总线 Demo</h2>
    <div class="grid">
      <ProviderA />
      <CallerB />
      <ProviderC v-if="showProviderC" />
    </div>

    <el-button @click="handleShowProviderC" type="primary">显示隐藏提供者C</el-button>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  import CallerB from './components/CallerB.vue'
  import ProviderA from './components/ProviderA.vue'
  import ProviderC from './components/ProviderC.vue'
  const showProviderC = ref(true)
  const handleShowProviderC = () => {
    showProviderC.value = !showProviderC.value
  }
</script>

<style scoped>
  .simple-bus-demo {
    padding: 24px;
    color: #1f2937;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 16px;
  }
  .card {
    padding: 16px;
    color: #1f2937;
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 8%);
  }
  .row {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  input {
    width: 100px;
    padding: 6px 8px;
    color: #111827;
    border: 1px solid #dddddd;
    border-radius: 6px;
  }
  .btn {
    padding: 8px 12px;
    color: #ffffff;
    cursor: pointer;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    border-radius: 6px;
  }
  .result {
    margin-top: 8px;
    color: #111827;
  }
</style>
