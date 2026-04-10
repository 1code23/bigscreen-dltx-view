<!-- 病害验证 -->
<template>
  <div class="disease-verification-com">
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, onMounted, onUnmounted, ref } from 'vue'
  import * as echarts from 'echarts'

  const chartRef = ref<HTMLElement | null>(null)
  let chart: echarts.ECharts | null = null

  // 横轴分类（按截图写死，后续接接口替换）
  const categories = ['已处置', '处置中', '跟踪观察', '拟列入专项']

  // 图例系列（按截图右上角顺序）
  const seriesDefs = [
    { name: '空洞', color: '#0EFF2E' },
    { name: '富水体', color: '#00C8FF' },
    { name: '脱空', color: '#086CF8' },
    { name: '一般部位', color: '#FFB700' },
    { name: '严重部位', color: '#FF1500' },
    { name: '其他隐患', color: '#EC70FF' }
  ] as const

  // 每个系列在每个分类下的值（先写死，后续接接口替换）
  const valuesMap: Record<(typeof seriesDefs)[number]['name'], number[]> = {
    空洞: [42, 50, 85, 40],
    富水体: [46, 72, 28, 36],
    脱空: [62, 44, 52, 64],
    一般部位: [22, 34, 46, 26],
    严重部位: [14, 28, 18, 16],
    其他隐患: [32, 18, 16, 28]
  }

  const barWidth = 6

  const hexToRgb = (hex: string) => {
    const s = hex.replace('#', '').trim()
    const full = s.length === 3 ? s.split('').map((c) => c + c).join('') : s
    const n = Number.parseInt(full, 16)
    if (!Number.isFinite(n) || full.length !== 6) return null
    return {
      r: (n >> 16) & 255,
      g: (n >> 8) & 255,
      b: n & 255
    }
  }

  const buildBarSeries = (name: string, color: string): echarts.SeriesOption => {
    const data = valuesMap[name as keyof typeof valuesMap] || categories.map(() => 0)
    const rgb = hexToRgb(color)
    const transparent = rgb ? `rgba(${rgb.r},${rgb.g},${rgb.b},0)` : 'rgba(0,0,0,0)'

    return {
      name,
      type: 'bar',
      data,
      barWidth,
      barGap: '20%',
      itemStyle: {
        // 常规柱状图：上实下透（透明度 1 → 0），无边框
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color },
          { offset: 1, color: transparent }
        ])
      },
      // hover 时不触发“聚焦导致其它系列变淡”
      emphasis: { focus: 'none' },
      select: { disabled: true },
      blur: { itemStyle: { opacity: 1 } }
    }
  }

  const buildOption = (): echarts.EChartsOption => {
    const series = seriesDefs.map((s) => buildBarSeries(s.name, s.color))

    return {
      tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
      animation: false,
      // 全局禁用 hover 导致的其它系列淡出
      emphasis: { focus: 'none' },
      legend: {
        orient: 'vertical',
        top: 6,
        right: 6,
        itemGap: 10,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
          color: 'rgb(255 255 255 / 75%)',
          fontSize: 12,
          fontFamily: 'Microsoft YaHei'
        },
        data: seriesDefs.map((s) => s.name)
      },
      grid: {
        left: 10,
        // 预留右侧图例空间
        right: 92,
        top: 24,
        bottom: 22,
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisTick: { show: false },
        axisLine: {
          show: true,
          lineStyle: { color: 'rgb(255 255 255 / 25%)' }
        },
        axisLabel: {
          color: 'rgb(255 255 255 / 75%)',
          fontSize: 12,
          interval: 0
        }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        splitNumber: 5,
        axisLabel: {
          color: 'rgb(255 255 255 / 55%)',
          fontSize: 12
        },
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          lineStyle: {
            color: 'rgb(255 255 255 / 18%)',
            type: 'dashed'
          }
        }
      },
      series
    }
  }

  const init = () => {
    if (!chartRef.value) return
    chart?.dispose()
    chart = echarts.init(chartRef.value)
    chart.setOption(buildOption(), true)
    chart.resize()
  }

  const resizeChart = () => {
    nextTick(() => {
      chart?.resize()
    })
  }

  defineExpose({
    resizeChart
  })

  const onResize = () => resizeChart()

  onMounted(() => {
    nextTick(() => {
      init()
      window.addEventListener('resize', onResize)
    })
  })

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    chart?.dispose()
    chart = null
  })
</script>

<style scoped lang="scss">
.disease-verification-com {
  width: 100%;
  height: 100%;
  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>
