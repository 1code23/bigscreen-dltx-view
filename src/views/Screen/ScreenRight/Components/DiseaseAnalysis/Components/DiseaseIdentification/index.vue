<!-- 病害分析 -->
<template>
  <div class="disease-identification-com">
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, onMounted, onUnmounted, ref } from 'vue'
  import * as echarts from 'echarts'

  const chartRef = ref<HTMLElement | null>(null)
  let chart: echarts.ECharts | null = null

  const categories = ['富水体', '脱空', '空洞', '严重部位', '一般部位', '其他']
  const values = [80, 65, 95, 48, 82, 66] // 先写死，后续接接口

  // 立方体柱体偏移（参考你给的 CubeLeft/CubeRight/CubeTop 方案）
  const offsetX = 6
  const offsetY = 4

  const CubeLeft = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
      xAxisPoint: [0, 0] as [number, number]
    },
    buildPath: function (ctx: any, shape: any) {
      const xAxisPoint = shape.xAxisPoint
      const c0 = [shape.x, shape.y]
      const c1 = [shape.x - offsetX, shape.y - offsetY]
      const c2 = [xAxisPoint[0] - offsetX, xAxisPoint[1] - offsetY]
      const c3 = [xAxisPoint[0], xAxisPoint[1]]
      ctx.moveTo(c0[0], c0[1])
      ctx.lineTo(c1[0], c1[1])
      ctx.lineTo(c2[0], c2[1])
      ctx.lineTo(c3[0], c3[1])
      ctx.closePath()
    }
  })

  const CubeRight = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
      xAxisPoint: [0, 0] as [number, number]
    },
    buildPath: function (ctx: any, shape: any) {
      const xAxisPoint = shape.xAxisPoint
      const c1 = [shape.x, shape.y]
      const c2 = [xAxisPoint[0], xAxisPoint[1]]
      const c3 = [xAxisPoint[0] + offsetX, xAxisPoint[1] - offsetY]
      const c4 = [shape.x + offsetX, shape.y - offsetY]
      ctx.moveTo(c1[0], c1[1])
      ctx.lineTo(c2[0], c2[1])
      ctx.lineTo(c3[0], c3[1])
      ctx.lineTo(c4[0], c4[1])
      ctx.closePath()
    }
  })

  const CubeTop = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0
    },
    buildPath: function (ctx: any, shape: any) {
      const c1 = [shape.x, shape.y]
      const c2 = [shape.x + offsetX, shape.y - offsetY]
      const c3 = [shape.x, shape.y - offsetY * 2]
      const c4 = [shape.x - offsetX, shape.y - offsetY]
      ctx.moveTo(c1[0], c1[1])
      ctx.lineTo(c2[0], c2[1])
      ctx.lineTo(c3[0], c3[1])
      ctx.lineTo(c4[0], c4[1])
      ctx.closePath()
    }
  })

  echarts.graphic.registerShape('CubeLeft', CubeLeft)
  echarts.graphic.registerShape('CubeRight', CubeRight)
  echarts.graphic.registerShape('CubeTop', CubeTop)

  const buildOption = (): echarts.EChartsOption => {
    const barWidth = 12
    const cubeData = values.map((v, i) => [i, v])

    const leftGradient = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: '#0092C3' },
      { offset: 1, color: 'rgb(0 60 119 / 0%)' }
    ])

    const rightGradient = new echarts.graphic.LinearGradient(0, 0, -0.09, 1, [
      { offset: 0, color: '#01BED9' },
      { offset: 0.5253, color: '#008EF0' },
      { offset: 1, color: 'rgb(0 134 244 / 0%)' }
    ])

    // 顶面提亮：保持 25deg 色系，增加高光过渡
    const topGradient = new echarts.graphic.LinearGradient(0.08, 0.95, 0.92, 0.05, [
      { offset: 0, color: '#29F1FA' },
      { offset: 0.65, color: '#29F1FA' },
      { offset: 1, color: '#29F1FA' }
    ])

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        formatter: (params: any) => {
          const p = Array.isArray(params) ? params[0] : params
          const name = p?.axisValue ?? p?.name ?? ''
          const value = p?.value ?? ''
          return `${name}<br/>数量：${value}`
        }
      },
      animation: false,
      grid: {
        left: 10,
        right: 10,
        top: 10,
        bottom: 22,
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisTick: { show: false },
        axisLine: { show: false },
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
      series: [
        {
          type: 'custom',
          name: '病害识别',
          data: cubeData,
          tooltip: { show: false },
          // 避免 hover 时联动淡出/变暗
          silent: true,
          renderItem: (params: any, api: any) => {
            const location = api.coord([api.value(0), api.value(1)])
            const xAxisPoint = api.coord([api.value(0), 0])

            return {
              type: 'group' as const,
              children: [
                {
                  type: 'CubeLeft',
                  shape: {
                    // 两个侧面向中间对齐：都以柱体中心线为起点
                    x: location[0],
                    y: location[1],
                    xAxisPoint: [xAxisPoint[0], xAxisPoint[1]]
                  },
                  style: api.style({
                    fill: leftGradient
                  })
                },
                {
                  type: 'CubeRight',
                  shape: {
                    // 两个侧面向中间对齐：都以柱体中心线为起点
                    x: location[0],
                    y: location[1],
                    xAxisPoint: [xAxisPoint[0], xAxisPoint[1]]
                  },
                  style: api.style({
                    fill: rightGradient
                  })
                },
                {
                  type: 'CubeTop',
                  shape: {
                    x: location[0],
                    y: location[1]
                  },
                  style: api.style({
                    fill: topGradient
                  })
                }
              ]
            } as any
          }
        },
        // 透明 bar：用于保留类目宽度/命中区域，不影响视觉
        {
          type: 'bar',
          data: values,
          barWidth: Math.max(barWidth, 10),
          itemStyle: { color: 'rgb(0 0 0 / 0%)' },
          tooltip: { show: true },
          emphasis: { disabled: true }
        }
      ]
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
.disease-identification-com {
  width: 100%;
  height: 100%;
  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>
