# FlvPlayer 组件

基于 `flv.js` 的 Vue3 视频播放器组件，支持 FLV 格式的实时视频流播放，具备自动保活、卡顿检测重连等功能。

## 📦 依赖

确保项目中已安装以下依赖：

```bash
npm install flv.js
```

## 🚀 特性

- ✅ 基于 flv.js 的 FLV 视频流播放
- ✅ 支持直接传入视频URL或通过API获取URL
- ✅ 自动保活机制，保持视频流连接
- ✅ 卡顿检测与自动重连
- ✅ 页面隐藏/显示时的智能处理
- ✅ TypeScript 支持
- ✅ 完整的事件回调系统

## 📋 Props

| 属性名 | 类型 | 默认值 | 必填 | 说明 |
|--------|------|--------|------|------|
| `src` | `string` | `''` | ❌ | 视频源URL，传入时直接播放该URL |
| `width` | `string` | `'100%'` | ❌ | 播放器宽度 |
| `height` | `string` | `'100%'` | ❌ | 播放器高度 |
| `controls` | `boolean` | `true` | ❌ | 是否显示播放控制条 |
| `autoplay` | `boolean` | `false` | ❌ | 是否自动播放 |
| `muted` | `boolean` | `false` | ❌ | 是否静音 |
| `poster` | `string` | `''` | ❌ | 封面图片URL |
| `code` | `string` | `''` | ❌ | 设备编号（用于获取URL API、用于保活API） |
| `channelId` | `number` | `1` | ❌ | 通道ID |
| `playId` | `string` | `''` | ❌ | 播放ID（使用src时传入以支持保活） |
| `getVideoUrlApi` | `string` | `''` | ❌ | 获取视频URL的API接口 |
| `keepAliveApi` | `string` | `''` | ❌ | 视频保活API接口 |

## 🎯 使用方式

### 方式一：直接传入视频URL（推荐）

当您已经有确定的视频URL时，可以直接传入`src`，无需调用获取URL的API：

```vue
<template>
  <FlvPlayer 
    :src="videoUrl"
    :playId="playId"
    :code="vehicleCode"
    :keepAliveApi="/api/video/keepAlive"
    :width="800"
    :height="600"
    :autoplay="true"
    :muted="true"
    @playerReady="onPlayerReady"
    @error="onError"
  />
</template>

<script setup>
import FlvPlayer from '@/common/FlvPlayer/index.vue'

const videoUrl = 'http://example.com/live/stream.flv'
const playId = '12345'
const vehicleCode = 'CAR001'

const onPlayerReady = (player) => {
  console.log('播放器准备就绪:', player)
}

const onError = (error) => {
  console.error('播放器错误:', error)
}
</script>
```

### 方式二：通过API获取视频URL

当需要通过API动态获取视频URL时：

```vue
<template>
  <FlvPlayer 
    :channelId="1"
    :code="vehicleCode"
    :getVideoUrlApi="/api/video/getUrl"
    :keepAliveApi="/api/video/keepAlive"
    :controls="true"
    :autoplay="false"
    @loadeddata="onLoadedData"
    @play="onPlay"
    @pause="onPause"
  />
</template>

<script setup>
import FlvPlayer from '@/common/FlvPlayer/index.vue'

const videoNumber = 'VIDEO_001'
const vehicleCode = 'CAR001'

const onLoadedData = () => {
  console.log('视频数据加载完成')
}

const onPlay = () => {
  console.log('开始播放')
}

const onPause = () => {
  console.log('暂停播放')
}
</script>
```

## 📡 事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `loadstart` | - | 开始加载视频 |
| `loadeddata` | - | 视频数据加载完成 |
| `play` | - | 开始播放 |
| `pause` | - | 暂停播放 |
| `ended` | - | 播放结束 |
| `error` | `error: any` | 播放器错误 |
| `playerReady` | `player: any` | 播放器初始化完成 |
| `playerDestroy` | - | 播放器销毁 |

## 🔧 方法

通过 `ref` 获取组件实例后可调用以下方法：

```vue
<template>
  <FlvPlayer ref="playerRef" :src="videoUrl" />
  <button @click="playVideo">播放</button>
  <button @click="pauseVideo">暂停</button>
  <button @click="reloadVideo">重新加载</button>
</template>

<script setup>
import { ref } from 'vue'
import FlvPlayer from '@/common/FlvPlayer/index.vue'

const playerRef = ref()

const playVideo = () => {
  playerRef.value?.play()
}

const pauseVideo = () => {
  playerRef.value?.pause()
}

const reloadVideo = () => {
  playerRef.value?.reload()
}

// 获取播放器实例
const getPlayerInstance = () => {
  return playerRef.value?.getPlayer()
}

// 获取视频元素
const getVideoElement = () => {
  return playerRef.value?.getVideoElement()
}
</script>
```

### 可用方法列表

| 方法名 | 参数 | 返回值 | 说明 |
|--------|------|--------|------|
| `play()` | - | `Promise<void>` | 播放视频 |
| `pause()` | - | `void` | 暂停视频 |
| `reload()` | - | `void` | 重新加载播放器 |
| `destroyPlayer()` | - | `void` | 销毁播放器 |
| `getPlayer()` | - | `any` | 获取flv.js播放器实例 |
| `getVideoElement()` | - | `HTMLVideoElement` | 获取video元素 |
| `flvStart(url)` | `url: string` | `void` | 使用指定URL重启播放 |

## 📝 API接口说明

### 获取视频URL接口

**请求参数：**
```javascript
{
  code: string,      // 视频编号
  channelId: number  // 通道ID
}
```

**返回数据：**
```javascript
{
  data: {
    playId: string,    // 播放ID
    streamUrl: string  // 视频流URL
  }
}
```

### 保活接口

**请求参数：**
```javascript
{
  code: string,   // 车辆编号
  playId: string  // 播放ID
}
```

## ⚡ 性能优化

组件内置了多项性能优化功能：

- **自动缓冲区清理**：避免内存占用过高
- **卡顿检测**：检测到卡顿时自动重连
- **页面隐藏处理**：页面隐藏时暂停检测，恢复时跳转到最新帧
- **保活机制**：每30秒自动发送保活请求

## ⚠️ 注意事项

1. **必要参数**：使用时必须提供 `src` 或 `code` 其中之一
2. **保活功能**：需要保活时必须提供 `code` 和 `playId`（或通过API获取）
3. **浏览器支持**：确保目标浏览器支持 flv.js
4. **资源清理**：组件会在卸载时自动清理资源，无需手动处理

## 🔍 故障排除

### 常见问题

1. **播放器无法初始化**
   - 检查浏览器是否支持 flv.js
   - 确认视频URL格式正确

2. **视频无法播放**
   - 检查网络连接
   - 确认视频流格式为FLV
   - 查看浏览器控制台错误信息

3. **保活失败**
   - 确认 `keepAliveApi` 接口地址正确
   - 检查 `code` 和 `playId` 参数是否有效

### 调试模式

组件内置了详细的日志输出，可通过浏览器控制台查看：

```javascript
// 播放器错误
console.error('FlvPlayer Error:', err)

// 卡顿检测
console.warn('检测到视频卡顿，正在重新启动播放...')

// 保活失败  
console.error('视频保活失败:', err)
``` 