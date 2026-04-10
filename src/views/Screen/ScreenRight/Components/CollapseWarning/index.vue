<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-04 16:10:20
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenRight\Components\CollapseWarning\index.vue
 * @LastEditTime: 2026-02-06 15:48:37
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="CollapseWarningCon">
    <ComTitleBox title="塌陷预警" content-height="263px">
      <template #extra>
        <TopBtn v-model:tabCon="tabCon"  @handleTabClick="handleTabClick"></TopBtn>
      </template>

      <div class="content-wrapper">
        <CardCon></CardCon>
        <TableCon  :table-header="tableHeader" :table-data="tableData" height="120px"/>
      </div>
    </ComTitleBox>
  </div>
</template>

<script setup lang="tsx">
  import ComTitleBox from '@/views/Screen/Components/ComTitleBox/index.vue'
  import TopBtn from '@/views/Screen/Components/TopBtn/index.vue'
  import CardCon from './Components/CardCon/index.vue'
  import TableCon from '@/views/Screen/Components/TabCon/index.vue'
  import lib from '@/utils/lib'

  import LandslideWarning from '@/views/Screen/Components/PopWindows/LandslideWarning/index.vue'//塌陷预警弹窗
  import { usePopWindowV2 } from 'znyg-frontend-common'
  const { showPopWindowV2 } = usePopWindowV2()
  
  import icon13Select from '@/assets/MapImg/13Select.png'
  import icon13 from '@/assets/MapImg/13.png'

  import redIcon from '@/assets/images/remarks/redIcon.png'
  import orangeIcon from '@/assets/images/remarks/orangeIcon.png'
  import yellowIcon from '@/assets/images/remarks/yellowIcon.png'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod'

  const toBd09 = (lng: number, lat: number) => {
    const [bdLng, bdLat] = gcj02tobd09(lng, lat)
    return { lng: Number(bdLng.toFixed(6)), lat: Number(bdLat.toFixed(6)) }
  }
  const popWindow = ref(null)//弹框
  const pointList = ref([
    // 1. 点示例 (BMarker)
    {
      overlayType: 'BMarker',
      tag: 'LandslideWarning_tag', // tag 现在在这里配置
      position: toBd09(121.55337421, 31.22250946),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: redIcon,
        size: { width: 40, height: 102 }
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
          LandslideWarning,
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
    {
      overlayType: 'BMarker',
      tag: 'LandslideWarning_tag', // tag 现在在这里配置
      position: toBd09(121.55371465, 31.22185585),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: orangeIcon,
        size: { width: 40, height: 102 }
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
          LandslideWarning,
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
    {
      overlayType: 'BMarker',
      tag: 'LandslideWarning_tag', // tag 现在在这里配置
      position: toBd09(121.55405509, 31.22120224),
      offset: { x: 0, y: -30 },
      icon: {
        imageUrl: yellowIcon,
        size: { width: 40, height: 102 }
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
          LandslideWarning,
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
      name:'预警分布',
      code:1,
      active:false
    }
  ])
  const handleTabClick = (item:any)=>{
    item.active = !item.active
    if(item.active){
      // 调用全局封装层渲染，不再需要第二个参数
      lib.setOverlaysByTag(pointList.value)
    }else{
      lib.clearOverlaysByTag('LandslideWarning_tag')
      popWindow.value?.close() // 关闭弹框
    }
  }

  const tableHeader = ref([
    {
      label: '预警等级',
      prop: 'level',
      render: (h, { row }) => {
        return <span style={{color:row?.level === '一级预警' ? '#FF0000' : row?.level === '二级预警' ? '#FF7700' : '#FFEE31'}}>{row?.level}</span>
      }
    },
    {
      label: '所在位置',
      prop: 'position'
    },
    {
      label: '预警时间',
      prop: 'time'
    }
  ])
  const tableData = ref([
    {
      level:'一级预警',
      position:"花木路段",
      time:"2025-09-12"
    },{
      level:'二级预警',
      position:"锦绣路段",
      time:"2025-09-12"
    },{
      level:'三级预警',
      position:"芳甸路段",
      time:"2025-09-12"
    }
  ])

</script>
<style lang="scss" scoped>
.CollapseWarningCon {
  width: 100%;
}
</style>