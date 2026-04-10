<template>
  <div class="map-container">
    <ZnMap
      ref="refZnMap"
      :overlay-list="lib.overlayList.value"
      :map-style-json="mapStyleNew"
      :height="1080"
      :zoom="13"
      :map-type="lib.store().screen.mapType"
      :center="center"
      style="position: absolute; background: #00223a"
      @plugin-ready="handlePluginReady"
      :plugins="['Mapvgl', 'Mapv']"
      @register="registerMap"
      :display-options="displayOptions"></ZnMap>
  </div>
</template>

<script setup lang="ts">
  import { useBus } from '@/utils/bus'
  import lib from '@/utils/lib'
  import { mapStyleNew } from '@/utils/mapStyle'
  import { ZnMapInstance } from 'znyg-frontend-map'

  import Disease from '@/views/Screen/Components/PopWindows/Disease/index.vue'
  import AccidentCase from '@/views/Screen/Components/PopWindows/AccidentCase/index.vue'
  import { usePopWindowV2 } from 'znyg-frontend-common'
  import diseaseIcon from '@/assets/images/remarks/diseaseIcon.png'//撒点图标
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod'

  const { showPopWindowV2 } = usePopWindowV2()
  declare let mapvgl: any
  const { registerMethod } = useBus('ScreenMap')

  const center = ref({ lng: 121.5447, lat: 31.2225 })

  const refZnMap = ref(null)
  const displayOptions = {
    indoor: false,
    poiText: true,
    poiIcon: false,
    building: false
  }

  const handlePluginReady = (map) => {
    // const mapvInstance = new mapvgl.View({
    //   map: map
    // })
    // 使用新的地图初始化管理机制
    // lib.triggerMapInit(mapvInstance)
    // console.log('地图初始化完成，lib.mapv已设置:', lib.mapv)
  }
  const registerMap = (m, i) => {
    lib.znMap = new ZnMapInstance(m, i, refZnMap.value.znMap)
    // 倾斜
    lib.znMap.map.enableRotate = true // 开启倾斜
    lib.znMap.map.setTilt(45)

    // 点击获取经纬度
    lib.znMap.map.addEventListener('click', (e: any) => {
      const point = e.latlng || e.point
      console.log('点击坐标:', point.lng, point.lat)
    })
    // 地图初始化完成
  }

  // 监听回车事件，当回车时调用getZoom和getCenter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const zoom = lib.znMap?.map.getZoom?.()
      const center = lib.znMap?.map.getCenter?.()
      const tilt = lib.znMap?.map.getTilt?.()
      console.log('中心点:', center)
      console.log('层级:', zoom)
      console.log('倾斜:', tilt)
      console.log(center.lng, center.lat, Number(zoom?.toFixed?.(2) ?? zoom), Number(tilt?.toFixed?.(2) ?? tilt))
    }
  }
  // #region 病害撒点
  const popWindow = ref(null) //弹框
  const toBd09 = (lng: number, lat: number) => {
    const [bdLng, bdLat] = gcj02tobd09(lng, lat)
    return { lng: Number(bdLng.toFixed(6)), lat: Number(bdLat.toFixed(6)) }
  }
  const pointList = ref([
    // 1. 点示例 (BMarker)
    {
      overlayType: 'BMarker',
      tag: 'Disease_tag', // tag 现在在这里配置
      position: toBd09(121.55303377, 31.22366669),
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
            width: 754,
            draggable: true,
            draggableClass: 'pop-window-title',
            dragInParent: true
          },
          Disease,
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
  lib.setOverlaysByTag(pointList.value)
  // #endregion 病害撒点

  // 在组件卸载时清理定时器
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown)
    lib.znMap?.map.destroy()

    lib.znMap = null
  })

  onMounted(() => {
    window.addEventListener('keydown', handleKeyDown)
  })
</script>

<style scoped>
  .map-container {
    position: relative;
    width: 100%;
    height: 100%;
  }
</style>
