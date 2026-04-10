<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2026-02-05 16:26:38
 * @Description: 
 * @FilePath: \bigscreen-dltx-view\src\views\Screen\ScreenMiddlePage\Components\MenuList\index.vue
 * @LastEditTime: 2026-02-06 16:44:35
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class="menu-list-com">
    <ul>
      <li v-for="(item,index) in tabList" :key="index" :class="item.active?'active':''" @click="handleChange(item)">
        <img :src="item?.icon"/>
        <span class="name">
          {{ item?.name }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import lib from '@/utils/lib'
import WaterDrainagePipe from '@/views/Screen/Components/PopWindows/WaterDrainagePipe/index.vue' // 雨水、污水管道
import SewerPipe from '@/views/Screen/Components/PopWindows/SewerPipe/index.vue'//污水管道

import { usePopWindowV2 } from 'znyg-frontend-common'
const { showPopWindowV2 } = usePopWindowV2()

import Icon1 from '@/assets/images/ScreenMiddlePage/menuList/icon1.png'
import Icon2 from '@/assets/images/ScreenMiddlePage/menuList/icon2.png'
import Icon3 from '@/assets/images/ScreenMiddlePage/menuList/icon3.png'
import Icon4 from '@/assets/images/ScreenMiddlePage/menuList/icon4.png'
import Icon5 from '@/assets/images/ScreenMiddlePage/menuList/icon5.png'
import Icon6 from '@/assets/images/ScreenMiddlePage/menuList/icon6.png'
import Icon7 from '@/assets/images/ScreenMiddlePage/menuList/icon7.png'

const tabList = ref([
  {
    name:"路网",
    icon:Icon1,
    active:false
  },{
    name:"雨水管道",
    icon:Icon2,
    active:false
  },{
    name:"污水管道",
    icon:Icon3,
    active:false
  },{
    name:"地铁施工",
    icon:Icon4,
    active:false
  },{
    name:"隧道施工",
    icon:Icon5,
    active:false
  },{
    name:"地铁站",
    icon:Icon6,
    active:false
  },{
    name:"地下广场",
    icon:Icon7,
    active:false
  }
])
// #region 雨水管道
const popWindowRainwater = ref(null) //弹框
const RainwaterPointList = ref([
  // 2. 线示例 (BPolyline)
  {
    overlayType: 'BPolyline',
    tag: 'RainwaterDrainagePipe_line_tag',
    path: [
      { lng: 121.5986791, lat: 31.25525 },
      { lng: 121.547901, lat: 31.2298 }
    ],
    strokeColor: 'red',
    strokeWeight: 4,
    strokeOpacity: 1,
    click: (e, item) => {
      console.log('点击了线，ID是:', item._id)
      popWindowRainwater.value?.close()
      // 弹窗
      popWindowRainwater.value = showPopWindowV2(
        {
          left: e.pixel.x,
          top: e.pixel.y,
          width: 278,
          draggable: true,
          draggableClass: 'pop-window-title',
          dragInParent: true
        },
        WaterDrainagePipe,
        {
          // title: '测试弹窗',
          data:{
            name:'雨水管道'
          },
          closePopWindow: () => {
            popWindowRainwater.value.close()
          }
        }
      )
    }
  }
])
// #endregion 雨水管道

// #region 污水管道
const popWindowSewer = ref(null) //弹框
const SewerPointList = ref([
  // 2. 线示例 (BPolyline)
  {
    overlayType: 'BPolyline',
    tag: 'SewerPipe_line_tag',
    path: [
      { lng: 121.5814, lat: 31.2128 },
      { lng: 121.592, lat: 31.1734 }
    ],
    strokeColor: 'orange',
    strokeWeight: 4,
    strokeOpacity: 1,
    click: (e, item) => {
      console.log('点击了线，ID是:', item._id)
      popWindowSewer.value?.close()
      // 弹窗
      popWindowSewer.value = showPopWindowV2(
        {
          left: e.pixel.x,
          top: e.pixel.y,
          width: 278,
          draggable: true,
          draggableClass: 'pop-window-title',
          dragInParent: true
        },
        WaterDrainagePipe,
        {
          data:{
            name:'污水管道'
          },
          closePopWindow: () => {
            popWindowSewer.value.close()
          }
        }
      )
    }
  }
])
// #endregion 污水管道

const handleChange = (item)=>{
  item.active = !item.active

  if(item.name=='雨水管道'){
    if(item.active){
      lib.setOverlaysByTag(RainwaterPointList.value)
    }else{
      lib.clearOverlaysByTag('RainwaterDrainagePipe_line_tag')
      popWindowRainwater.value?.close()
    }
  }

  if(item.name=='污水管道'){
    if(item.active){
      lib.setOverlaysByTag(SewerPointList.value)
    }else{
      lib.clearOverlaysByTag('SewerPipe_line_tag')
      popWindowSewer.value?.close()
    }
    
  }
}
</script>

<style scoped lang="scss">
.menu-list-com{
  position: absolute;
  bottom:100px;
  left:19px;
  ul{
    li{
      cursor: pointer;
      display: flex;
      align-items: center;
      margin-top: 10px;

      width: 124px;
      height: 29px;
      line-height: 29px;
      background: url('@/assets/images/ScreenMiddlePage/menuList/noSelectMenu.png') no-repeat center;
      padding-left: 13px;

      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: 400;
      font-size: 14px;
      color: #FFFFFF;
      line-height: 20px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      &.active{
        background: url('@/assets/images/ScreenMiddlePage/menuList/selectMenu.png') no-repeat center;
      }
      .name{
        padding-left: 12px;
      }
    }
  }
}
</style>
