<template>
  <div class="AccidentCaseCon">
    <ComTitleBox title="事故案例" content-height="210px">
      <template #extra>
        <TopBtn v-model:tabCon="tabCon"  @handleTabClick="handleTabClick"></TopBtn>
      </template>
      <div class="content-wrapper">
        <TabBtn class="tab-btn-class" v-model:tabCon="tabBtnList" v-model:activeTab="activeTab" @handleTabClick="handleTabClickTabBtn"></TabBtn>
        <div class="body-con">
          <Severity v-show="activeTab=='one'"/>
          <causeDistribute ref="causeDistributeRef" v-show="activeTab=='two'" />
        </div>
      </div>
    </ComTitleBox>
  </div>
</template>

<script setup lang="tsx">
  import ComTitleBox from '@/views/Screen/Components/ComTitleBox/index.vue'
  import TopBtn from '@/views/Screen/Components/TopBtn/index.vue'
  import TabBtn from '@/views/Screen/Components/TabBtn/index.vue'
  import Severity from  './Components/Severity/index.vue'//严重程度
  import diseaseIcon from '@/assets/images/remarks/diseaseIcon.png'//撒点图标
  import causeDistribute from './Components/causeDistribute/index.vue'
  import lib from '@/utils/lib'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod'
  import { nextTick } from 'vue'

  import AccidentCase from '@/views/Screen/Components/PopWindows/AccidentCase/index.vue'
  import { usePopWindowV2 } from 'znyg-frontend-common'
  const { showPopWindowV2 } = usePopWindowV2()
  const causeDistributeRef = ref<any>(null)

  // const activeTabCon = ref(1)
  const popWindow = ref(null) //弹框
  const toBd09 = (lng: number, lat: number) => {
    const [bdLng, bdLat] = gcj02tobd09(lng, lat)
    return { lng: Number(bdLng.toFixed(6)), lat: Number(bdLat.toFixed(6)) }
  }
  const pointList = ref([
    // 1. 点示例 (BMarker)
    {
      overlayType: 'BMarker',
      tag: 'AccidentCase_tag', // tag 现在在这里配置
      position: toBd09(121.55382813, 31.22155405),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: diseaseIcon,
        size: { width: 54, height: 75 }
      },
      click: (e, item) => {
        console.log(e,'888')
        popWindow.value?.close()
        // 弹窗
        popWindow.value = showPopWindowV2(
          {
            left: e.pixel.x,
            top: e.pixel.y,
            width: 278,
            draggable: true,
            draggableClass: 'pop-window-title',
            dragInParent: true
          },
          AccidentCase,
          {
            // title: '测试弹窗',
            closePopWindow: () => {
              popWindow.value.close()
            }
          }
        )

        // console.log('点击了点，ID是:', item._id)
        // // 使用 updateOverlayById 确保地图组件感知到变化并重绘
        // lib.updateOverlayById(item._id, (target) => {
        //   // console.log('target', target)
        //   // target.icon.imageUrl = icon13Select
        // })
      }
    },
    // // 2. 线示例 (BPolyline)
    // {
    //   overlayType: 'BPolyline',
    //   tag: 'test_tag',
    //   path: [
    //     { lng: 104.0658, lat: 30.6212 },
    //     { lng: 104.0858, lat: 30.6412 }
    //   ],
    //   strokeColor: 'red',
    //   strokeWeight: 4,
    //   strokeOpacity: 1,
    //   click: (e, item) => {
    //     console.log('点击了线，ID是:', item._id)
    //   }
    // },
    // // 3. 圆形示例 (BCircle)
    // {
    //   overlayType: 'BCircle',
    //   tag: 'test_tag',
    //   center: { lng: 104.0758, lat: 30.6312 },
    //   radius: 500,
    //   fillColor: '#0ff',
    //   fillOpacity: 0.3,
    //   strokeColor: '#00f',
    //   strokeWeight: 2,
    //   click: (e, item) => {
    //     console.log('点击了圆，ID是:', item._id)
    //   }
    // }
  ])
  const tabCon = ref([
    {
      name:'事故位置',
      code:1,
      active:false
    }
  ])
  const activeTab = ref('one')
  const tabBtnList = ref([
    {
      name:"严重程度",
      code:'one'
    },{
      name:"事故成因",
      code:'two'
    }
  ])
  
  const handleTabClick = (item:any)=>{
    // activeTabCon.value = item.code
    item.active = !item.active
    console.log(item.active,'9999999999B')
    if(item.active){
      // 调用全局封装层渲染，不再需要第二个参数
      lib.setOverlaysByTag(pointList.value)
    }else{
      lib.clearOverlaysByTag('AccidentCase_tag')
      popWindow.value?.close() // 关闭弹框
    }
  }
  const handleTabClickTabBtn = (item:any)=>{
    if (item?.code === 'two') {
      nextTick(() => {
        causeDistributeRef.value?.resizeChart?.()
      })
    }
  }
</script>
<style lang="scss" scoped>
.AccidentCaseCon {
  .tab-btn-class {
    margin: 16px 0;
  }
  .body-con {
    >img {
      margin-left:30px;
    }
  }
}
</style>