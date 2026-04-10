<template>
  <div class="cause-distribute">
    <div class="chart-wrap">
      <img class="center-img" :src="gearImg" alt="" />
      <div ref="chartRef" class="chart"></div>
    </div>

    <div class="list">
      <div v-for="item in list" :key="item.name" class="row">
        <div class="left">
          <span class="dot" :style="{ background: item.color }"></span>
          <span class="name">{{ item.name }}</span>
        </div>
        <div class="right">
          <span class="count">{{ item.count }}</span>
          <span class="percent" :style="{ color: item.color }">{{ item.percent }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
  import * as echarts from 'echarts'
  import gearImg from '@/assets/images/ScreenLeft/RoadRisk/gear.png'

  type CauseItem = {
    name: string
    count: number
    color: string
  }

  // 先写死数据，后续接接口替换
  const rawList = ref<CauseItem[]>([
    { name: '地下管线问题', count: 36, color: '#0EFF2E' },
    { name: '土地病害', count: 22, color: '#00C8FF' },
    { name: '工程施工', count: 11, color: '#086CF8' },
    { name: '自然灾害', count: 2, color: '#FFB700' },
    { name: '重力负荷', count: 2, color: '#FF1500' },
    { name: '原因不明', count: 1, color: '#EC70FF' }
  ])

  const total = computed(() => rawList.value.reduce((s, i) => s + i.count, 0))
  const list = computed(() => {
    const t = total.value || 1
    return rawList.value.map((i) => ({
      ...i,
      percent: Math.round((i.count / t) * 100)
    }))
  })

  const chartRef = ref<HTMLElement | null>(null)
  let chart: echarts.ECharts | null = null

  const buildOption = (): echarts.EChartsOption => {
    const t = total.value || 0
    const seriesData = rawList.value.map((i) => ({
      name: i.name,
      value: i.count,
      itemStyle: { color: i.color }
    }))

    return {
      animation: false,
      tooltip: {
        trigger: 'item',
        renderMode: 'html',
        appendToBody: true,
        extraCssText: 'z-index: 99999;'
      },
      series: [
        {
          type: 'pie',
          radius: ['72%', '84%'],
          center: ['50%', '50%'],
          startAngle: 90,
          padAngle: 3,
          avoidLabelOverlap: false,
          label: { show: false },
          labelLine: { show: false },
          data: seriesData
        }
      ],
      graphic: [
        {
          type: 'group',
          left: '50%',
          top: '50%',
          bounding: 'raw',
          children: [
            // {
            //   type: 'circle',
            //   shape: { r: 32 },
            //   style: { fill: 'rgb(0 109 193 / 45%)' }
            // },
            {
              type: 'text',
              x: 0,
              y: -6,
              style: {
                text: `${t}`,
                fill: '#ffffff',
                fontSize: 20,
                fontFamily: 'DIN Alternate',
                fontWeight: 700,
                align: 'center',
                verticalAlign: 'middle'
              }
            },
            {
              type: 'text',
              x: 0,
              y: 12,
              style: {
                text: '事故成因',
                fill: 'rgb(255 255 255 / 75%)',
                fontSize: 9,
                fontFamily: 'Microsoft YaHei',
                align: 'center',
                verticalAlign: 'middle'
              }
            }
          ]
        }
      ]
    }
  }

  const resize = () => chart?.resize()

  onMounted(() => {
    nextTick(() => {
      if (!chartRef.value) return
      chart?.dispose()
      chart = echarts.init(chartRef.value)
      chart.setOption(buildOption(), true)
      chart.resize()
      window.addEventListener('resize', resize)
    })
  })

  onUnmounted(() => {
    window.removeEventListener('resize', resize)
    chart?.dispose()
    chart = null
  })

  const resizeChart = () => {
    nextTick(() => {
      chart?.resize()
    })
  }

  defineExpose({
    resizeChart
  })
</script>

<style scoped lang="scss">
  .cause-distribute {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 133px;
    padding: 0 30px;
  }
  .chart-wrap {
    position: relative;
    flex: 0 0 121px;
    width: 40%;
    max-width: 121px;
    height: 100%;
  }
  .chart {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
  }
  .center-img {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 0;
    width: 74px;
    height: 74px;
    pointer-events: none;
    user-select: none;
    transform: translate(-50%, -50%);
  }
  .list {
    display: grid;
    flex: 1;
    grid-template-columns: 1fr 1fr;
    gap: 10px 16px;
  }
  .row {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    margin-bottom: 4px;
    font-family: 'Microsoft YaHei';
    font-size: 14px;
    line-height: 18px;
    color: rgb(255 255 255 / 85%);
  }
  .left {
    position: relative;
    display: flex;
    align-items: center;
    min-width: 0;
    padding-left: 16px;
  }
  .dot {
    position: absolute;
    top: 4px;
    left: 0;
    flex: 0 0 10px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .name {
    overflow: hidden;
    font-size: 14px;
    color: #dbdbdb;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .right {
    display: flex;
    gap: 18px;
    align-items: baseline;
    padding-left: 16px;
    white-space: nowrap;
  }
  .count {
    font-family: 'DIN Alternate';
    font-size: 16px;
    font-weight: bold;
    color: #ffffff;
  }
  .percent {
    font-family: 'DIN Alternate';
    font-size: 16px;
    font-weight: bold;
    color: rgb(255 255 255 / 70%);
  }
</style>

