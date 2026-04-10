<template>
  <div class="flv-player" :style="{ width: width, height: height }">
    <video
      v-show="!showError"
      class="flv-video"
      ref="videoElement"
      :width="width"
      :height="height"
      :controls="controls"
      :autoplay="autoplay"
      :muted="muted"
      :poster="poster"
      @loadstart="onLoadStart"
      @loadeddata="onLoadedData"
      @play="onPlay"
      @pause="onPause"
      @ended="onEnded"
      @error="onError"></video>

    <!-- 播放失败时的错误展示 -->
    <div v-if="showError" class="error-overlay">
      <div class="error-content">
        <div class="error-icon">
          <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        </div>
        <div class="error-title">播放失败</div>
        <div class="error-message">{{ errorMessage }}</div>
        <div class="error-actions">
          <button class="retry-btn" @click="handleRetry">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path
                d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
            </svg>
            重试
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, onUnmounted, ref, watchEffect } from 'vue'

  import lib from '@/utils/lib'

  // 使用全局的 flvjs 对象（已在 HTML 中通过 script 标签引入）
  declare const flvjs: any

  // Props 定义
  interface Props {
    // 视频源URL
    src?: string
    // 播放器宽度
    width?: string
    // 播放器高度
    height?: string
    // 是否显示控制条
    controls?: boolean
    // 是否自动播放
    autoplay?: boolean
    // 是否静音
    muted?: boolean
    // 封面图片
    poster?: string
    // 设备编号
    code?: string
    // 通道id
    channelId?: number
    // 播放ID（当使用src时需要传入以支持保活）
    playId?: string
    // 获取视频url接口
    getVideoUrlApi?: string
    // 视频保活接口
    keepAliveApi?: string
  }

  const props = withDefaults(defineProps<Props>(), {
    width: '100%',
    height: '100%',
    controls: true,
    autoplay: false,
    muted: false,
    poster: '',
    code: '',
    channelId: 1,
    playId: '',
    getVideoUrlApi: '',
    keepAliveApi: ''
  })

  // Emits 定义
  const emit = defineEmits<{
    loadstart: []
    loadeddata: []
    play: []
    pause: []
    ended: []
    error: [error: any]
    playerReady: [player: any]
    playerDestroy: []
  }>()

  // 响应式数据
  const videoElement = ref<HTMLVideoElement>()
  const flvPlayer = ref<any>(null)
  const isReady = ref(false)
  const error = ref<string>('')

  // 错误状态相关
  const showError = ref(false)
  const errorMessage = ref('')

  // 添加新的响应式数据
  const currentPlayId = ref<string>('')
  const streamUrl = ref<string>('')
  const keepAliveTimer = ref<any>(null)
  const lastDecodedFrame = ref<number>(0)
  const bHidden = ref<number>(0)
  const bStop = ref<number>(0)

  // 检查 flv.js 支持
  const checkFlvSupport = () => {
    if (!flvjs.isSupported()) {
      throw new Error('当前浏览器不支持 flv.js')
    }
  }

  // 获取视频URL
  const getVideoUrl = async () => {
    if (!props.code) return null

    try {
      const { data }: any = await lib.api.requestApi(props.getVideoUrlApi, {
        code: props.code,
        channelId: props.channelId
      })

      if (data) {
        currentPlayId.value = data.playId + ''
        streamUrl.value = data.streamUrl
        return data.streamUrl
      }
    } catch (err) {
      console.error('获取视频URL失败:', err)
      emit('error', err)
    }
    return null
  }

  // 启动保活定时器
  const startKeepAlive = () => {
    if (keepAliveTimer.value) {
      clearInterval(keepAliveTimer.value)
    }

    // 获取当前的playId（优先使用props中的playId，其次使用API获取的playId）
    const activePlayId = props.playId || currentPlayId.value

    if (props.code && activePlayId && props.keepAliveApi) {
      keepAliveTimer.value = setInterval(async () => {
        try {
          await lib.api.requestApi(props.keepAliveApi, {
            code: props.code,
            playId: activePlayId
          })
        } catch (err) {
          console.error('视频保活失败:', err)
        }
      }, 30000)
    }
  }

  // 停止保活定时器
  const stopKeepAlive = () => {
    if (keepAliveTimer.value) {
      clearInterval(keepAliveTimer.value)
      keepAliveTimer.value = null
    }
  }

  // 创建播放器
  const createPlayer = async () => {
    try {
      showError.value = false
      errorMessage.value = ''
      checkFlvSupport()

      if (!videoElement.value) return

      let videoUrl = ''

      // 优化：如果传入了src，直接使用src，不调用API
      if (props.src) {
        videoUrl = props.src
        streamUrl.value = props.src
        // 如果传入了playId，则使用传入的playId
        if (props.playId) {
          currentPlayId.value = props.playId
        }
      } else if (props.code) {
        // 没有src但有code时，通过API获取
        videoUrl = await getVideoUrl()
        if (!videoUrl) return
      } else {
        console.warn('需要提供src或code参数')
        return
      }

      if (!videoUrl) return

      // 重置统计变量
      lastDecodedFrame.value = 0
      bHidden.value = 0
      bStop.value = 0

      // 创建 flv 播放器
      flvPlayer.value = flvjs.createPlayer(
        {
          type: 'flv',
          isLive: true,
          url: videoUrl,
          duration: 0
        },
        {
          autoCleanupSourceBuffer: true, // 对SourceBuffer进行自动清理
          autoCleanupMaxBackwardDuration: 12, // 当向后缓冲区持续时间超过此值（以秒为单位）时，请对SourceBuffer进行自动清理
          autoCleanupMinBackwardDuration: 8, // 指示进行自动清除时为反向缓冲区保留的持续时间（以秒为单位）。
          enableStashBuffer: false, // 关闭IO隐藏缓冲区
          isLive: true,
          lazyLoad: false,
          statisticsInfoReportInterval: 2000
        }
      )

      // 绑定到视频元素
      flvPlayer.value.attachMediaElement(videoElement.value)

      // 加载视频
      flvPlayer.value.load()

      // 绑定事件
      bindPlayerEvents()

      // 自动播放
      if (props.autoplay) {
        await flvPlayer.value.play()
      }

      isReady.value = true
      emit('playerReady', flvPlayer.value)

      // 清除错误状态
      showError.value = false
      errorMessage.value = ''

      // 启动保活机制
      startKeepAlive()
    } catch (err: any) {
      error.value = err.message || '播放器初始化失败'
      console.error('FlvPlayer Error:', err)
      emit('error', err)
    }
  }

  // 绑定播放器事件
  const bindPlayerEvents = () => {
    if (!flvPlayer.value) return

    // 错误事件
    flvPlayer.value.on(flvjs.Events.ERROR, (errorType: string, errorDetail: string, errorInfo: any) => {
      console.error('FlvPlayer Error:', errorType, errorDetail, errorInfo)
      error.value = `播放错误: ${errorDetail}`
      // 设置错误状态
      showError.value = true
      errorMessage.value = `播放错误: ${errorDetail}`
      emit('error', { errorType, errorDetail, errorInfo })
    })

    // 统计信息事件 - 添加卡顿检测
    flvPlayer.value.on(flvjs.Events.STATISTICS_INFO, (statInfo: any) => {
      // 检查页面是否隐藏
      if (document.visibilityState === 'hidden') {
        bHidden.value = 1
        return
      }

      // 如果页面从隐藏状态恢复，跳转到缓冲区末尾
      if (bHidden.value === 1) {
        if (videoElement.value && flvPlayer.value?.buffered?.length > 0) {
          videoElement.value.currentTime = flvPlayer.value.buffered.end(0) - 1
        }
        bHidden.value = 0
        return
      }

      // 首次获取统计信息
      if (lastDecodedFrame.value === 0) {
        lastDecodedFrame.value = statInfo.decodedFrames
        return
      }

      // 检测是否有新解码帧（卡顿检测）
      if (lastDecodedFrame.value !== statInfo.decodedFrames) {
        lastDecodedFrame.value = statInfo.decodedFrames
      } else {
        // 没有新解码帧，可能卡顿了
        lastDecodedFrame.value = 0

        // 如果没有停止标志，重新启动播放
        if (bStop.value === 0) {
          console.warn('检测到视频卡顿，正在重新启动播放...')
          const currentUrl = streamUrl.value || props.src
          if (currentUrl) {
            flvStart(currentUrl)
          }
        }
      }
    })
  }

  // FLV播放启动函数（基于Vue2代码）
  const flvStart = (streamurl: string) => {
    if (!videoElement.value || !streamurl) return

    if (flvjs.isSupported()) {
      // 停止上一次的播放
      if (flvPlayer.value) {
        try {
          flvPlayer.value.destroy()
        } catch (err) {
          console.error('销毁播放器失败:', err)
        }
      }

      // 重置状态
      bStop.value = 0
      lastDecodedFrame.value = 0
      bHidden.value = 0

      // 创建新的播放器
      flvPlayer.value = flvjs.createPlayer(
        {
          type: 'flv',
          isLive: true,
          url: streamurl,
          duration: 0
        },
        {
          autoCleanupSourceBuffer: true,
          autoCleanupMaxBackwardDuration: 12,
          autoCleanupMinBackwardDuration: 8,
          enableStashBuffer: false,
          isLive: true,
          lazyLoad: false,
          statisticsInfoReportInterval: 2000
        }
      )

      flvPlayer.value.attachMediaElement(videoElement.value)
      flvPlayer.value.load()

      // 绑定事件
      bindPlayerEvents()

      // 开始播放
      flvPlayer.value.play().catch((err: any) => {
        console.error('播放失败:', err)
        // 设置错误状态
        showError.value = true
        errorMessage.value = '播放失败，请重试'
      })

      isReady.value = true

      // 清除错误状态
      showError.value = false
      errorMessage.value = ''
    }
  }

  // 销毁播放器
  const destroyPlayer = () => {
    if (flvPlayer.value) {
      try {
        flvPlayer.value.pause()
        flvPlayer.value.unload()
        flvPlayer.value.detachMediaElement()
        flvPlayer.value.destroy()
        flvPlayer.value = null
        isReady.value = false
        emit('playerDestroy')
      } catch (err) {
        console.error('Destroy player error:', err)
      }
    }

    // 停止保活
    stopKeepAlive()
  }

  // 播放
  const play = async () => {
    if (videoElement.value && isReady.value) {
      try {
        await videoElement.value.play()
      } catch (err) {
        console.error('Play error:', err)
      }
    }
  }

  // 暂停
  const pause = () => {
    if (videoElement.value && isReady.value) {
      videoElement.value.pause()
    }
  }

  // 重新加载
  const reload = () => {
    createPlayer()
  }

  // 获取播放器实例
  const getPlayer = () => {
    return flvPlayer.value
  }

  // 获取视频元素
  const getVideoElement = () => {
    return videoElement.value
  }

  // 事件处理
  const onLoadStart = () => {
    emit('loadstart')
  }

  const onLoadedData = () => {
    emit('loadeddata')
  }

  const onPlay = () => {
    emit('play')
  }

  const onPause = () => {
    emit('pause')
  }

  const onEnded = () => {
    emit('ended')
  }

  const onError = (event: Event) => {
    // 设置错误状态
    showError.value = true
    errorMessage.value = '视频播放失败，请检查网络连接或视频源'
    emit('error', event)
  }

  // 处理重试
  const handleRetry = () => {
    showError.value = false
    errorMessage.value = ''
    reload()
  }

  // 组件挂载
  watch(
    [() => props.src, () => props.code],
    async () => {
      destroyPlayer()
      await nextTick()
      createPlayer()
    },
    {
      immediate: true
    }
  )

  // 组件卸载
  onUnmounted(() => {
    bStop.value = 1 // 设置停止标志，避免重连
    destroyPlayer()
  })

  // 暴露方法
  defineExpose({
    play,
    pause,
    reload,
    destroyPlayer,
    getPlayer,
    getVideoElement,
    flvStart // 暴露flvStart方法
  })
</script>

<style scoped lang="scss">
  .flv-player {
    position: relative;
    overflow: hidden;

    .flv-video {
      background: #000; // 添加黑色背景
    }

    // 错误遮罩层
    .error-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }

    // 错误内容容器
    .error-content {
      text-align: center;
      color: #fff;
      padding: 20px;
      max-width: 300px;
    }

    // 错误图标
    .error-icon {
      margin-bottom: 16px;
      color: #ff4d4f;

      svg {
        width: 48px;
        height: 48px;
      }
    }

    // 错误标题
    .error-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 8px;
      color: #fff;
    }

    // 错误信息
    .error-message {
      font-size: 14px;
      color: #ccc;
      margin-bottom: 20px;
      line-height: 1.5;
    }

    // 错误操作按钮
    .error-actions {
      .retry-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        background: #1890ff;
        color: #fff;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.3s ease;

        &:hover {
          background: #40a9ff;
          transform: translateY(-1px);
        }

        &:active {
          transform: translateY(0);
        }

        svg {
          width: 16px;
          height: 16px;
        }
      }
    }
  }
</style>
