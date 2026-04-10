<template>
  <div class="road-risk-two-echarts">
    <div class="legend">
      <div class="legend-item">
        <span class="dot dot-1"></span>
        <span class="text">基坑施工</span>
      </div>
      <div class="legend-item">
        <span class="dot dot-2"></span>
        <span class="text">地面沉陷过快</span>
      </div>
      <div class="legend-item">
        <span class="dot dot-3"></span>
        <span class="text">管道渗漏</span>
      </div>
      <div class="legend-item">
        <span class="dot dot-4"></span>
        <span class="text">地下存在病害体</span>
      </div>
    </div>

    <div class="charts">
      <div class="chart-item">
        <img class="center-img" :src="gearImg" alt="" />
        <div ref="chartRef0" class="echarts-dom"></div>
      </div>
      <div class="chart-item">
        <img class="center-img" :src="gearImg" alt="" />
        <div ref="chartRef1" class="echarts-dom"></div>
      </div>
      <div class="chart-item">
        <img class="center-img" :src="gearImg" alt="" />
        <div ref="chartRef2" class="echarts-dom"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, nextTick } from 'vue'
  import * as echarts from 'echarts'
  import gearImg from '@/assets/images/ScreenLeft/RoadRisk/gear.png'

  const chartRef0 = ref<HTMLElement | null>(null)
  const chartRef1 = ref<HTMLElement | null>(null)
  const chartRef2 = ref<HTMLElement | null>(null)

  const chartTitles = ['高风险', '中风险', '低风险'] as const
  let chartInstances: echarts.ECharts[] = []

  const SEGMENT_NAMES = ['基坑施工', '地面沉陷过快', '管道渗漏', '地下存在病害体'] as const
  const SEGMENT_COLORS = ['#00eeff', '#ffb700', '#086cf8', '#0eff2e']

  /** 每个图四类风险源的示例数量（后续可换接口数据），占比由数量自动计算 */
  const MOCK_COUNTS_BY_CHART: number[][] = [
    [1, 1, 0, 2],
    [3, 5, 4, 6],
    [20, 18, 25, 40]
  ]

  const buildSeriesData = (chartIndex: number) => {
    const counts = MOCK_COUNTS_BY_CHART[chartIndex] || [1, 1, 1, 1]
    const total = counts.reduce((a, b) => a + b, 0) || 1
    return SEGMENT_COLORS.map((color, i) => {
      const count = counts[i]
      const percentNum = (count / total) * 100
      const percentStr = `${percentNum.toFixed(2)}%`
      return {
        value: count,
        name: SEGMENT_NAMES[i],
        count,
        percent: percentStr,
        itemStyle: {
          color,
          shadowBlur: 10,
          shadowColor: `${color}66`
        }
      }
    })
  }

  const buildOption = (centerTitle: string, chartIndex: number): echarts.EChartsOption => {
    const data = buildSeriesData(chartIndex)

    return {
      backgroundColor: 'transparent',
      animation: false,
      tooltip: {
        trigger: 'item',
        renderMode: 'html',
        appendToBody: true,
        confine: false,
        backgroundColor: 'rgb(0 20 40 / 90%)',
        borderColor: '#00d4ff',
        borderWidth: 1,
        extraCssText: 'z-index: 99999;',
        position: (point, _params, _dom, _rect, size) => {
          // 让 tooltip 永远不超出屏幕边界
          const viewWidth = size?.viewSize?.[0] ?? window.innerWidth
          const viewHeight = size?.viewSize?.[1] ?? window.innerHeight
          const boxWidth = size?.contentSize?.[0] ?? 0
          const boxHeight = size?.contentSize?.[1] ?? 0

          const margin = 8
          let x = point[0] + margin
          let y = point[1] + margin

          if (x + boxWidth + margin > viewWidth) x = viewWidth - boxWidth - margin
          if (y + boxHeight + margin > viewHeight) y = viewHeight - boxHeight - margin
          if (x < margin) x = margin
          if (y < margin) y = margin

          return [x, y]
        },
        textStyle: {
          color: '#ffffff',
          fontSize: 12,
          fontFamily: 'Microsoft YaHei'
        },
        formatter: (params: unknown) => {
          const p = params as { data?: { name?: string; count?: number; percent?: string } }
          const d = p.data
          if (!d) return ''
          return `${d.name ?? ''}<br/>数量：${d.count ?? 0}条<br/>占比：${d.percent ?? ''}`
        }
      },
      series: [
        {
          type: 'pie',
          radius: ['80%', '92%'],
          center: ['50%', '50%'],
          startAngle: 90,
          clockwise: true,
          padAngle: 5,
          avoidLabelOverlap: false,
          label: { show: false },
          labelLine: { show: false },
          emphasis: {
            scale: true,
            scaleSize: 4,
            itemStyle: {
              shadowBlur: 14
            }
          },
          data
        }
      ],
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '40%',
          style: {
            text: centerTitle,
            fill: '#ffffff',
            fontSize: 13,
            fontFamily: 'Microsoft YaHei',
            fontWeight: 400
          }
        },
        {
          type: 'text',
          left: 'center',
          top: '52%',
          style: {
            text: '路段',
            fill: '#ffffff',
            fontSize: 13,
            fontFamily: 'Microsoft YaHei',
            fontWeight: 400,
            opacity: 0.9
          }
        }
      ]
    }
  }

  const resizeCharts = () => {
    chartInstances.forEach((c) => c?.resize())
  }

  const initCharts = () => {
    const doms = [chartRef0.value, chartRef1.value, chartRef2.value]
    chartInstances.forEach((c) => c?.dispose())
    chartInstances = []

    doms.forEach((dom, idx) => {
      if (!dom) return
      const inst = echarts.init(dom)
      inst.setOption(buildOption(chartTitles[idx], idx))
      chartInstances.push(inst)
    })
  }

  onMounted(() => {
    nextTick(() => {
      initCharts()
      window.addEventListener('resize', resizeCharts)
    })
  })

  onUnmounted(() => {
    window.removeEventListener('resize', resizeCharts)
    chartInstances.forEach((c) => c?.dispose())
    chartInstances = []
  })
</script>

<style scoped lang="scss">
  .road-risk-two-echarts {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 392px;
    height: 131px;
    padding: 0 10px;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    height: 44px;
    margin-top: -5px;
    .legend-item {
      display: flex;
      gap: 4px;
      align-items: center;
      font-family: 'Microsoft YaHei';
      font-size: 14px;
      font-weight: 400;
      color: #dbdbdb;
      white-space: nowrap;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
    .dot-1 {
      background: #00eeff;
    }
    .dot-2 {
      background: #ffb700;
    }
    .dot-3 {
      background: #086cf8;
    }
    .dot-4 {
      background: #0eff2e;
    }
  }
  .charts {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px;
    margin-top: 20px;
  }
  .chart-item {
    position: relative;
    width: 100px;
    height: 100px;
  }
  .center-img {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 0;
    width: 70px;
    height: 70px;
    transform: translate(-50%, -50%);
  }
  .echarts-dom {
    position: relative;
    z-index: 1;
    width: 100px;
    height: 100px;
  }
</style>
