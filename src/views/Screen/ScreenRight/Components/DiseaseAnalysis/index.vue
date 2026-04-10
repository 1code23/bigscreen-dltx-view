<template>
  <div class="disease-analysis-com">
  <ComTitleBox title="病害分析" content-height="276px">
    <template #extra>
      <TopBtn v-model:tabCon="tabCon"  @handleTabClick="handleTabClick"></TopBtn>
    </template>
    <div class="content-wrapper">
      <div class='wrapper-class'>
        <div class="wrapper-class-item">
          <span class="text">当年探测病害总数</span>
          <span class="right">
            <span class="number red">86</span>
          </span>
        </div>
        <div class="wrapper-class-item">
          <span class="text">同比下降</span>
          <span class="right">
            <img class="image" src="@/assets/images/ScreenRight/DiseaseAnalysis/descendIcon.png"></img>
            <span class="number green">10%</span>
          </span>
        </div>
      </div>
      <TabBtn v-model:tabCon="tabBtnList" v-model:activeTab="activeTab" @handleTabClick="handleTabClickTabBtn"></TabBtn>
      <div class="body-con">
        <DiseaseIdentification ref="diseaseIdentificationRef" v-show="activeTab=='one'" />
        <DiseaseVerfication ref="diseaseVerificationRef" v-show="activeTab=='two'"/>
        <DiseaseRiskLevel v-show="activeTab=='three'" />
        <!-- <img v-show="activeTab=='two'" src="@/assets/images/ScreenRight/DiseaseAnalysis/twoEcharts.png"/> -->
        <!-- <img v-show="activeTab=='three'" src="@/assets/images/ScreenRight/DiseaseAnalysis/threeEcharts.png"/> -->
      </div>
    </div>
  </ComTitleBox>
</div>
</template>

<script setup lang="ts">
  import { nextTick } from 'vue'
  import ComTitleBox from '@/views/Screen/Components/ComTitleBox/index.vue'
  import TopBtn from '@/views/Screen/Components/TopBtn/index.vue'
  import TabBtn from '@/views/Screen/Components/TabBtn/index.vue'
  import lib from '@/utils/lib'
  import Disease from '@/views/Screen/Components/PopWindows/Disease/index.vue'
  import DiseaseIdentification from './Components/DiseaseIdentification/index.vue'
  import DiseaseVerfication from './Components/DiseaseVerification/index.vue'
  import DiseaseRiskLevel from './Components/DiseaseRiskLevel/index.vue'
  import { usePopWindowV2 } from 'znyg-frontend-common'

  import diseaseDistributionIcon from '@/assets/images/remarks/diseaseDistribution.png'
  import diseaseLevel1Icon from '@/assets/images/remarks/disease_1.png'
  import diseaseLevel2Icon from '@/assets/images/remarks/disease_2.png'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod'

  const toBd09 = (lng: number, lat: number) => {
    const [bdLng, bdLat] = gcj02tobd09(lng, lat)
    return { lng: Number(bdLng.toFixed(6)), lat: Number(bdLat.toFixed(6)) }
  }

  const { showPopWindowV2 } = usePopWindowV2()
  const popWindow = ref<any>(null) // 弹框

  const TAG_DISTRIBUTION = 'DiseaseDistribution_tag'
  const TAG_RISK = 'DiseaseRisk_tag'

  const openDiseasePop = (e: any, item: any) => {
    popWindow.value?.close?.()
    popWindow.value = showPopWindowV2(
      {
        left: e.pixel.x,
        top: e.pixel.y,
        width: 754,
        draggable: true,
        draggableClass: 'pop-window-title',
        dragInParent: true
      },
      Disease,
      {
        closePopWindow: () => {
          popWindow.value?.close?.()
        }
      }
    )
  }

  const activeTabCon = ref(1)
  const tabCon = ref([
    {
      name:'病害分布',
      code:1,
      active: false
    },{
      name:'病害风险等级',
      code:2,
      active: false
    }
  ])
  const activeTab = ref('one')
  const diseaseIdentificationRef = ref<any>(null)
  const diseaseVerificationRef = ref<any>(null)
  const tabBtnList = ref([
    {
      name:"病害识别",
      code:'one'
    },{
      name:"病害验证",
      code:'two'
    },{
      name:"病害风险等级",
      code:'three'
    }
  ])

  // 病害分布撒点（写死示例数据）
  const distributionPointList = ref<any[]>([
    {
      overlayType: 'BMarker',
      tag: TAG_DISTRIBUTION,
      position: toBd09(121.55314725, 31.22311308),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseDistributionIcon,
        size: { width: 40, height: 102 }
      },
      click: openDiseasePop
    },
    {
      overlayType: 'BMarker',
      tag: TAG_DISTRIBUTION,
      position: toBd09(121.55337421, 31.22250946),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseDistributionIcon,
        size: { width: 40, height: 102 }
      },
      click: openDiseasePop
    },
    {
      overlayType: 'BMarker',
      tag: TAG_DISTRIBUTION,
      position: toBd09(121.55360117, 31.22190585),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseDistributionIcon,
        size: { width: 40, height: 102 }
      },
      click: openDiseasePop
    }
  ])

  // 病害风险等级撒点（写死示例数据，按等级使用不同图标）
  const riskPointList = ref<any[]>([
    {
      overlayType: 'BMarker',
      tag: TAG_RISK,
      position: toBd09(121.55326073, 31.22306308),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseLevel1Icon,
        size: { width: 40, height: 102 }
      },
      level: 1,
      click: openDiseasePop
    },
    {
      overlayType: 'BMarker',
      tag: TAG_RISK,
      position: toBd09(121.55348769, 31.22245946),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseLevel1Icon,
        size: { width: 40, height: 102 }
      },
      level: 1,
      click: openDiseasePop
    },
    {
      overlayType: 'BMarker',
      tag: TAG_RISK,
      position: toBd09(121.55371465, 31.22185585),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseLevel2Icon,
        size: { width: 40, height: 102 }
      },
      level: 2,
      click: openDiseasePop
    },
    {
      overlayType: 'BMarker',
      tag: TAG_RISK,
      position: toBd09(121.55394161, 31.22125224),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseLevel2Icon,
        size: { width: 40, height: 102 }
      },
      level: 2,
      click: openDiseasePop
    }
  ])

  const clearDistribution = () => {
    lib.clearOverlaysByTag(TAG_DISTRIBUTION)
  }
  const clearRisk = () => {
    lib.clearOverlaysByTag(TAG_RISK)
  }
  const closePop = () => {
    popWindow.value?.close?.()
  }

  const handleTabClick = (item:any)=>{
    activeTabCon.value = item.code

    // 再次点击取消；两类撒点互不影响
    if (item.code === 1) {
      item.active = !item.active

      if (item.active) {
        lib.setOverlaysByTag(distributionPointList.value)
      } else {
        clearDistribution()
        closePop()
      }
      return
    }

    if (item.code === 2) {
      item.active = !item.active

      if (item.active) {
        lib.setOverlaysByTag(riskPointList.value)
      } else {
        clearRisk()
        closePop()
      }
    }
  }
  const handleTabClickTabBtn = (item:any)=>{
    if (item?.code === 'one') {
      nextTick(() => {
        diseaseIdentificationRef.value?.resizeChart?.()
      })
      return
    }
    if (item?.code === 'two') {
      nextTick(() => {
        diseaseVerificationRef.value?.resizeChart?.()
      })
    }
  }

  onUnmounted(() => {
    clearDistribution()
    clearRisk()
    closePop()
  })
</script>
<style scoped lang="scss">
.disease-analysis-com {
  .content-wrapper {
    .wrapper-class {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin: 16px 0;
      .wrapper-class-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 188px;
        padding-right: 16px;
        padding-left: 12px;
        font-family: 'Microsoft YaHei';
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
        color: #79b9d1;
        text-align: left;
        text-transform: none;
        background: url('@/assets/images/ScreenRight/DiseaseAnalysis/bgCard.png') no-repeat center;
        .text {
          &::before {
            display: inline-block;
            width: 6px;
            height: 6px;
            margin-right: 8px;
            vertical-align: middle;
            content: '';
            background: #00d4ff;
            border-radius: 50%;
          }
        }
        .right {
          .image {
            margin-right: 6px;
          }
          .number {
            font-family: 'DIN Alternate';
            font-size: 18px;
            font-style: normal;
            font-weight: bold;
            line-height: 20px;
            text-align: left;
            text-transform: none;
            &.green {
              color: #16ff54;
            }
            &.red {
              color: #ff2916;
            }
          }
        }
      }
    }
    .body-con {
      width: 100%;
      height: 195px;
      max-height: 195px;
      margin-top: 10px;
      text-align: center;
      :deep(.disease-identification-com) {
        height: 100%;
      }
    }
  }
}
</style>