<!-- 病害风险等级 -->
<template>
  <div class="disease-riskLevel-com">
    <div class="stage">

      <div class="level level-c" :style="{ backgroundImage: `url(${levelCImg})` }">
        <div class="txt">
          <div class="line1">C级</div>
          <div class="line2 yellow">
            <span class="num">{{ levelData.C.count }}</span>
            <span class="pct">{{ levelData.C.percent }}%</span>
          </div>
        </div>
      </div>

      <div class="level level-a" :style="{ backgroundImage: `url(${levelAImg})` }">
        <div class="txt">
          <div class="line1">A级</div>
          <div class="line2 green">
            <span class="num">{{ levelData.A.count }}</span>
            <span class="pct">{{ levelData.A.percent }}%</span>
          </div>
        </div>
      </div>

      <div class="level level-b" :style="{ backgroundImage: `url(${levelBImg})` }">
        <div class="txt">
          <div class="line1">B级</div>
          <div class="line2 blue">
            <span class="num">{{ levelData.B.count }}</span>
            <span class="pct">{{ levelData.B.percent }}%</span>
          </div>
        </div>
      </div>

      <div class="level level-d" :style="{ backgroundImage: `url(${levelDImg})` }">
        <div class="txt">
          <div class="line1">D级</div>
          <div class="line2 orange">
            <span class="num">{{ levelData.D.count }}</span>
            <span class="pct">{{ levelData.D.percent }}%</span>
          </div>
        </div>
      </div>

      <img class="bottom" :src="bottomImg" alt="" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import bottomImg from '@/assets/images/ScreenRight/DiseaseAnalysis/bottom.png'
  import levelAImg from '@/assets/images/ScreenRight/DiseaseAnalysis/levelA.png'
  import levelBImg from '@/assets/images/ScreenRight/DiseaseAnalysis/levelB.png'
  import levelCImg from '@/assets/images/ScreenRight/DiseaseAnalysis/levelC.png'
  import levelDImg from '@/assets/images/ScreenRight/DiseaseAnalysis/levelD.png'

  const levelData = {
    A: { count: 30, percent: 30 },
    B: { count: 35, percent: 35 },
    C: { count: 20, percent: 20 },
    D: { count: 15, percent: 15 }
  }
</script>

<style scoped lang="scss">
.disease-riskLevel-com {
  width: 100%;
  height: 100%;
}
.stage {
  position: relative;
  width: 100%;
  height: 100%;
}
.bottom {
  position: absolute;
  bottom: 16px;
  left: 50%;
  width: 200px;
  height: auto;
  pointer-events: none;
  user-select: none;
  opacity: 0.95;
  transform: translateX(-50%);
}
.level {
  position: absolute;
  filter: drop-shadow(0 6px 10px rgb(0 0 0 / 35%));
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%;
  .txt {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: center;
    justify-content: center;
    font-family: 'Microsoft YaHei';
    user-select: none;
  }
  .line1 {
    font-size: 14px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 0.5px;
  }
  .line2 {
    display: flex;
    gap: 6px;
    align-items: baseline;
    font-size: 16px;
    font-weight: bold;
  }
  .yellow {
    color: #ffdd00;
  }
  .blue {
    color: #00ddff;
  }
  .green {
    color: #00ff88;
  }
  .orange {
    color: #ff7300;
  }
  .num {
    font-size: 16px;
    line-height: 1;
  }
  .pct {
    font-size: 14px;
    line-height: 1;
    opacity: 0.9;
  }
}
.level-a {
  bottom: 111px;
  left: 239px;
  width: 65px;
  height: 65px;
}
.level-b {
  bottom: 43px;
  left: 50%;
  width: 86px;
  height: 86px;
  transform: translateX(-50%);
}
.level-c {
  bottom: 83px;
  left: 87px;
  width: 62px;
  height: 62px;
}
.level-d {
  right: 81px;
  bottom: 45px;
  width: 62px;
  height: 62px;
}
</style>
