<template>
  <div class="RoadRiskCom">
    <ComTitleBox title="道路风险" content-height="419px">
      <template #extra>
        <!-- <div class="test-btn" @click="handleClick">撒点+弹窗测试</div> -->
        <TopBtn v-model:tabCon="tabCon"  @handleTabClick="handleTabClick"></TopBtn>
      </template>
      <div class="content-wrapper">
        <div class="oneCard">
          <div class="oneCardItem oneCardLeft">
            <img src="@/assets/images/ScreenLeft/RoadRisk/RoadRiskBg.png"/>
          </div>
          <div class="oneCardItem oneCardRight">
            <div class="risk-summary">
              <div class="list">
                <div class="row">
                  <div class="label">高风险路段</div>
                  <div class="triangleRed"></div>
                  <div class="value">
                    <div class="value-content">
                      <span class="count colorRed">1</span>
                      <span class="unit">条</span>
                    </div>
                    <span class="percent">(1.05%)</span>
                  </div>
                </div>
                <div class="row">
                  <div class="label">中风险路段</div>
                  <div class="triangleYellow"></div>
                  <div class="value">
                    <div class="value-content">
                      <span class="count colorYellow">5</span>
                      <span class="unit">条</span>
                    </div>
                    <span class="percent">(5.26%)</span>
                  </div>
                </div>
                <div class="row">
                  <div class="label">低风险路段</div>
                  <div class="triangleGreen"></div>
                  <div class="value">
                    <div class="value-content">
                      <span class="count colorGreen">89</span>
                      <span class="unit">条</span>
                    </div>
                    <span class="percent">(93.69%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <TwoTitle title="风险源"></TwoTitle>
        <div class="twoCard">
          <!-- <img src="@/assets/images/ScreenLeft/RoadRisk/RoadRiskTwoEcharts.png"/> -->
          <RoadRiskTwoEcharts />
        </div>
      </div>
    </ComTitleBox>
  </div>
</template>

<script setup lang="ts">
  import TopBtn from '@/views/Screen/Components/TopBtn/index.vue'
  import TwoTitle from '@/views/Screen/Components/TwoTitle/index.vue'

  import ComTitleBox from '@/views/Screen/Components/ComTitleBox/index.vue'
  import RoadRiskTwoEcharts from './Components/RoadRiskTwoEcharts.vue'

  import lib from '@/utils/lib'
  import { roadRiskLineData } from './lineData'
  import type { RoadRiskLevel } from './lineData'
  import DiagnosticRecord from '@/views/Screen/Components/PopWindows/DiagnosticRecord/index.vue'
  import { usePopWindowV2 } from 'znyg-frontend-common'

  const { showPopWindowV2 } = usePopWindowV2()

  const TAG_DEFAULT_LINE = 'RoadRisk_default_line_tag'
  const TAG_LEVEL_LINE = 'RoadRisk_level_line_tag'

  const diagnosticPop = ref<ReturnType<typeof showPopWindowV2> | null>(null)

  const openDiagnosticRecord = (e: any, level: RoadRiskLevel) => {
    diagnosticPop.value?.close?.()
    const px = e?.pixel
    const left = typeof px?.x === 'number' ? px.x : 200
    const top = typeof px?.y === 'number' ? px.y : 200
    diagnosticPop.value = showPopWindowV2(
      {
        left,
        top,
        width: 560,
        draggable: true,
        draggableClass: 'pop-window-title',
        dragInParent: true
      },
      DiagnosticRecord,
      {
        closePopWindow: () => {
          diagnosticPop.value?.close?.()
        },
        riskLevel: level
      }
    )
  }

  const activeTabCon = ref(1)
  const tabCon = ref([
    {
      name:'INSAR监测',
      code:1,
      active: false
    }
  ])
  const handleTabClick = (item:any)=>{
    activeTabCon.value = item.code

    // 再次点击：清除分等级颜色线路，仅保留默认底部线路
    item.active = !item.active
    if (item.active) {
      lib.setOverlaysByTag(levelLineOverlays.value)
    } else {
      diagnosticPop.value?.close?.()
      lib.clearOverlaysByTag(TAG_LEVEL_LINE)
    }
  }

  const defaultLineOverlays = ref<any[]>([
    {
      overlayType: 'BPolyline',
      tag: TAG_DEFAULT_LINE,
      path: roadRiskLineData.defaultPath,
      strokeColor: '#bbb',
      strokeWeight: 6,
      strokeOpacity: 0.5
    }
  ])

  const levelColorMap: Record<string, string> = {
    low: '#a2ef4d',
    medium: '#ff9900',
    high: '#a52e2e'
  }

  const levelLineOverlays = computed(() => {
    return roadRiskLineData.segments.map((seg) => ({
      overlayType: 'BPolyline',
      tag: TAG_LEVEL_LINE,
      path: seg.path,
      strokeColor: levelColorMap[seg.level],
      strokeWeight: 8,
      strokeOpacity: 1,
      enableClicking: true,
      click: (e: any) => {
        openDiagnosticRecord(e, seg.level)
      }
    }))
  })

  onMounted(() => {
    // 地图加载后默认绘制底部线路（灰色半透明）
    lib.setOverlaysByTag(defaultLineOverlays.value)
  })

  onUnmounted(() => {
    diagnosticPop.value?.close?.()
    lib.clearOverlaysByTag(TAG_LEVEL_LINE)
    lib.clearOverlaysByTag(TAG_DEFAULT_LINE)
  })
</script>

<style lang="scss" scoped>
.RoadRiskCom {
  .colorRed {
    color: #ff4000!important;
  }
  .colorYellow {
    color: #ffc534!important;
  }
  .colorGreen {
    color: #00f953!important;
  }
  .oneCard {
    position: relative;
    display: flex;
    flex-direction: row;
    margin: 10px 0;
    .oneCardItem {
      flex: 1
    }
    .oneCardLeft {
      display: flex;
      flex: 0 0 170px;
      align-items: center;
      justify-content: center;
      > img {
        width: 178px;
        height: 188px;
        object-fit: contain;
      }
    }
    .oneCardRight {
      display: flex;
      align-items: center;
      padding-left: 10px;
    }
    .risk-summary {
      display: flex;
      gap: 14px;
      align-items: center;
      width: 100%;
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 12px;
      justify-content: center;
      padding-right: 6px;
      .row {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        font-family: 'Microsoft YaHei';
        font-size: 12px;
        line-height: 16px;
        color: rgb(255 255 255 / 70%);
      }
      .label {
        position: relative;
        padding-left: 6px;
        font-size: 14px;
        color: #dbdbdb;
        &::before {
          position: absolute;
          left: -30px;
          width: 36px;
          height: 2px;
          content: '-----';
        }
      }
      .row:nth-child(1) .label::before {
        color: #ff4000;
      }
      .row:nth-child(2) .label::before {
        color: #ffc534;
      }
      .row:nth-child(3) .label::before {
        color: #00f953;
      }
      .triangleRed {
        width: 0;
        height: 0;
        margin: 0 16px;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
        border-left: 6px solid #ff4000;
      }
      .triangleYellow {
        width: 0;
        height: 0;
        margin: 0 16px;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
        border-left: 6px solid #ffc534;
      }
      .triangleGreen {
        width: 0;
        height: 0;
        margin: 0 16px;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
        border-left: 6px solid #00f953;
      }
      .value {
        display: flex;
        gap: 6px;
        align-items: baseline;
        .value-content {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          width: 30px;
        }
        .count {
          font-family: 'DIN Alternate';
          font-size: 14px;
          font-weight: bold;
          color: #ffffff;
        }
        .unit {
          font-size: 12px;
          color: #dbdbdb;
        }
        .percent {
          margin-left: 16px;
          font-size: 14px;
          font-weight: bold;
          color: #ffffff;
        }
      }
    }
  }
  .twoCard {
    text-align: center;
  }
}
</style>
