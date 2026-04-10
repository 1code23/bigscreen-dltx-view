<template>
  <div class="ScreenTop">
    <div class="weather">
      <span class="weather-icon">{{ weatherIcon }}</span>
      <span class="weather-text">{{ weatherDisplay }}</span>
    </div>
    <div class="middle">浦东城市道路管养平台</div>
    <div class="right">{{ dateTimeText }}</div>
  </div>
</template>

<script lang="ts">
  export default {
    name: 'ScreenTop'
  }
</script>
<script setup lang="ts">
  import { computed, onMounted, onUnmounted, ref } from 'vue'

  import { weatherCodeToIcon, weatherCodeToZh } from '@/const/weather'
  import useStore from '@/store'

  const { screen: screenStore } = useStore()

  const dateTimeText = ref('')
  const weatherDisplay = ref('')
  const weatherIcon = ref('')
  let timerId: number | null = null

  onMounted(() => {
    loadWeather()
    formatNow()
    timerId = window.setInterval(formatNow, 1000)
  })

  onUnmounted(() => {
    if (timerId !== null) {
      clearInterval(timerId)
      timerId = null
    }
  })

  async function loadWeather() {
    const latitude = 30.66
    const longitude = 104.06
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FShanghai`
    try {
      const res = await fetch(url)
      const data = await res.json()
      const code: number | undefined = data?.current?.weather_code
      const min: number | undefined = data?.daily?.temperature_2m_min?.[0]
      const max: number | undefined = data?.daily?.temperature_2m_max?.[0]
      const desc = code !== undefined && weatherCodeToZh[code] ? weatherCodeToZh[code] : '—'
      const icon = code !== undefined && weatherCodeToIcon[code] ? weatherCodeToIcon[code] : 'ℹ'
      if (min !== undefined && max !== undefined) {
        weatherDisplay.value = `天气：${desc}  ${Math.round(min)}℃-${Math.round(max)}℃`
      } else {
        weatherDisplay.value = `天气：${desc}`
      }
      weatherIcon.value = icon
    } catch {
      weatherDisplay.value = '天气：—'
      weatherIcon.value = 'ℹ'
    }
  }

  function formatNow() {
    const now = new Date()
    const y = now.getFullYear()
    const m = String(now.getMonth() + 1).padStart(2, '0')
    const d = String(now.getDate()).padStart(2, '0')
    const hh = String(now.getHours()).padStart(2, '0')
    const mm = String(now.getMinutes()).padStart(2, '0')
    const ss = String(now.getSeconds()).padStart(2, '0')
    dateTimeText.value = `${y}年${m}月${d}日 ${hh}:${mm}:${ss}`
  }
</script>
<style lang="scss" scoped>
  .ScreenTop {
    position: relative;
    top: 0;
    left: 0;
    z-index: 10;
    display: flex;
    justify-content: space-between;
    width: $screen-width;
    height: $screen-top-height;
    // background: url('../../../assets/ScreenTop/topBg.png');
    background-size: cover;
    .middle {
      position: absolute;
      left: 50%;
      padding-top: 5px;
      font-family: YouSheBiaoTiHei;
      font-size: 38px;
      color: #ffffff;
      letter-spacing: 5px;
      transform: translateX(-50%);
    }
    .left {
      display: flex;
      gap: 6px;
      width: 180px;
      padding-top: 10px;
      padding-left: 10px;
      font-size: 14px;
      color: #ffffff;
      text-align: center;
      white-space: nowrap;
    }
    .right {
      position: absolute;
      right: 10px;
      width: 180px;
      padding-top: 10px;
      font-size: 14px;
      color: #ffffff;
      text-align: center;
      white-space: nowrap;
    }
    .weather {
      position: absolute;
      right: 200px;
      display: flex;
      gap: 6px;
      width: 180px;
      padding-top: 10px;
      padding-left: 10px;
      font-size: 14px;
      color: #ffffff;
      text-align: center;
      white-space: nowrap;
    }
  }
</style>
