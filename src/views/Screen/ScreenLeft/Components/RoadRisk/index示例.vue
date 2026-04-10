<template>
  <div class="RoadRiskCom">
    <ComTitleBox title="道路风险" content-height="419px">
      <template #extra>
        <!-- <div class="test-btn" @click="handleClick">撒点+弹窗测试</div> -->
        <TopBtn v-model:tabCon="tabCon"  @handleTabClick="handleTabClick"></TopBtn>
      </template>
      <div class="content-wrapper">
        <div class="oneCard">
          <img src="@/assets/images/ScreenLeft/RoadRisk/RoadRiskBg.png"/>
        </div>
        <TwoTitle title="风险源"></TwoTitle>
        <div class="twoCard">
          <img src="@/assets/images/ScreenLeft/RoadRisk/RoadRiskTwoEcharts.png"/>
        </div>
      </div>
    </ComTitleBox>
  </div>
</template>

<script setup lang="ts">
  import TopBtn from '@/views/Screen/Components/TopBtn/index.vue'
  import TwoTitle from '@/views/Screen/Components/TwoTitle/index.vue'

  import ComTitleBox from '@/views/Screen/Components/ComTitleBox/index.vue'
  import Test1 from '@/views/Screen/Components/PopWindows/Test1/index.vue'

  import icon13 from '@/assets/MapImg/13.png'
  import icon13Select from '@/assets/MapImg/13Select.png'

  import lib from '@/utils/lib'
  import { usePopWindowV2 } from 'znyg-frontend-common'
  const { showPopWindowV2 } = usePopWindowV2()
  let checked = ref(false)

  const activeTabCon = ref(1)
  const tabCon = ref([
    {
      name:'INSAR监测',
      code:1
    }
  ])
  const handleTabClick = (item:any)=>{
    activeTabCon.value = item.code
  }

  const handleClick = () => {
    // 再次点击清除 (示例中依然可以通过 tag 清除一组数据)
    lib.clearOverlaysByTag('test_tag')
    checked.value = !checked.value
    if (!checked.value) return

    // 修正后的点线面示例数据
    const demoOverlays = [
      // 1. 点示例 (BMarker)
      {
        overlayType: 'BMarker',
        tag: 'test_tag', // tag 现在在这里配置
        position: { lng: 104.0758, lat: 30.6312 },
        offset: { x: 0, y: -56 },
        icon: {
          imageUrl: icon13,
          size: { width: 77, height: 112 }
        },
        click: (e, item) => {
          console.log('点击了点，ID是:', item._id)
          // 使用 updateOverlayById 确保地图组件感知到变化并重绘
          lib.updateOverlayById(item._id, (target) => {
            // console.log('target', target)
            target.icon.imageUrl = icon13Select
          })
        }
      },
      // 2. 线示例 (BPolyline)
      {
        overlayType: 'BPolyline',
        tag: 'test_tag',
        path: [
          { lng: 104.0658, lat: 30.6212 },
          { lng: 104.0858, lat: 30.6412 }
        ],
        strokeColor: 'red',
        strokeWeight: 4,
        strokeOpacity: 1,
        click: (e, item) => {
          console.log('点击了线，ID是:', item._id)
        }
      },
      // 3. 圆形示例 (BCircle)
      {
        overlayType: 'BCircle',
        tag: 'test_tag',
        center: { lng: 104.0758, lat: 30.6312 },
        radius: 500,
        fillColor: '#0ff',
        fillOpacity: 0.3,
        strokeColor: '#00f',
        strokeWeight: 2,
        click: (e, item) => {
          console.log('点击了圆，ID是:', item._id)
        }
      }
    ]

    // 调用全局封装层渲染，不再需要第二个参数
    lib.setOverlaysByTag(demoOverlays)

    // 弹窗测试
    const popWindow = showPopWindowV2(
      {
        left: 500,
        top: 100,
        width: 400,
        draggable: true,
        draggableClass: 'test-pop-window-title',
        dragInParent: true
      },
      Test1,
      {
        title: '测试弹窗',
        closePopWindow: () => {
          popWindow.close()
        }
      }
    )
  }
</script>

<style lang="scss" scoped>
.RoadRiskCom{
  .oneCard {
    margin: 10px 0;
  }
  .twoCard{
    text-align: center;
  }
}
  .test-btn {
    width: 76px;
    height: 22px;
    background: rgba(1, 205, 211, 0.2);
    border: 1px solid #01cdd3;
    border-radius: 2px;
    font-size: 12px;
    color: #01cdd3;
    text-align: center;
    line-height: 20px;
    cursor: pointer;
  }
</style>
