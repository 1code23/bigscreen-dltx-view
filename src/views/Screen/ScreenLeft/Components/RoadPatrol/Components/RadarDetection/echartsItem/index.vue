<template>
  <div class="RadarDetectionComEchartsItem" ref="chartRef">
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  list: {
    type: Array as any,
    default: () => []
  }
})

const chartRef = ref<HTMLElement | null>(null)
let myChart: echarts.ECharts | null = null

const initChart = () => {
  if (!chartRef.value) return
  if (myChart) {
    myChart.dispose()
  }
  myChart = echarts.init(chartRef.value)

  const series = props.list.map((item: any, index: number) => {
    // 3 items, positions: 16.66%, 50%, 83.33%
    const centerX = (index * 33.33 + 16.66) + '%'
    
    return {
      type: 'gauge',
      center: [centerX, '33%'], // Slightly up to make room for label
      radius: '65%', 
      startAngle: 90,
      endAngle: -270,
      pointer: {
        show: false
      },
      progress: {
        show: true,
        overlap: false,
        roundCap: true,
        clip: false,
        itemStyle: {
          color: item.color
        },
        width: 6 // Width of the colored ring
      },
      axisLine: {
        lineStyle: {
          width: 6, // Width of the background track
          color: [[1, 'rgba(255,255,255,0.1)']]
        }
      },
      splitLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        show: false
      },
      data: [{
        value: item.value,
        name: item.name + '\n覆盖率'
      }],
      title: {
        fontSize: 12,
        color: '#fff',
        lineHeight: 15,
        fontFamily: 'Microsoft YaHei',
        show: true,
        offsetCenter: [0, '160%'] // Label position
      },
      detail: {
        show: true,
        formatter: '{value}%',
        color: '#fff',
        fontSize: 14,
        offsetCenter: [0, 0]
      }
    }
  })

  const option = {
    series: series
  }

  myChart.setOption(option)
  
  window.addEventListener('resize', handleResize)
}

const handleResize = () => {
  myChart?.resize()
}

onMounted(() => {
  nextTick(() => {
    initChart()
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  myChart?.dispose()
})

watch(() => props.list, () => {
  initChart()
}, { deep: true })

</script>

<style scoped lang="scss">
.RadarDetectionComEchartsItem {
  width: 100%;
  height: 100%;
}
</style>
