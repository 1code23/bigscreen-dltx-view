<!-- 病害详情(派单) -->
<template>
  <div class="DiseasePop">
    <backgroundCon title="病害详情(派单)" class="bgCon" @close="close">
      <template #content>
        <div class="disease-pop-body">
          <!-- 上：左信息 + 右进度 -->
          <div class="disease-pop-top">
            <div class="disease-pop-top-left">
              <TopTitle title="病害基本信息" />
              <div class="info-grid">
                <RowItem title="专业类型">
                  <template #text>{{ detail.proType }}</template>
                </RowItem>
                <RowItem title="设施类型">
                  <template #text>{{ detail.facilityType }}</template>
                </RowItem>
                <RowItem title="病害类型">
                  <template #text>{{ detail.diseaseType }}</template>
                </RowItem>
                <RowItem title="病害严重等级">
                  <template #text>{{ detail.severity }}</template>
                </RowItem>
                <RowItem title="所属道路">
                  <template #text>{{ detail.roadName }}</template>
                </RowItem>
                <RowItem title="所属路格">
                  <template #text>{{ detail.roadGrid }}</template>
                </RowItem>
                <RowItem title="发现时间">
                  <template #text>
                    <span class="val-strong">{{ detail.discoverTime }}</span>
                  </template>
                </RowItem>
                <RowItem title="病害来源">
                  <template #text>{{ detail.source }}</template>
                </RowItem>
                <RowItem title="病害尺寸" :is-show-border-bottom="false">
                  <template #text>
                    <span class="val-strong">{{ detail.size }}</span>
                  </template>
                </RowItem>
                <RowItem class="photo-in-row" title="病害照片" :is-show-border-bottom="false">
                  <template #text>
                    <img class="photo-thumb" :src="detail.diseasePhoto" alt="" />
                  </template>
                </RowItem>
              </div>

              <TopTitle title="病害派单信息" />
              <div class="info-grid info-grid--compact">
                <RowItem title="是否高风险">
                  <template #text>{{ detail.highRisk }}</template>
                </RowItem>
                <RowItem title="维修策略">
                  <template #text>{{ detail.strategy }}</template>
                </RowItem>
              </div>

              <TopTitle title="病害维修信息" />
              <div class="info-grid">
                <RowItem title="维修状态">
                  <template #text>{{ detail.repairStatus }}</template>
                </RowItem>
                <RowItem title="维修方法">
                  <template #text>{{ detail.repairMethod }}</template>
                </RowItem>
                <RowItem title="修复时间">
                  <template #text>
                    <span class="val-strong">{{ detail.repairTime }}</span>
                  </template>
                </RowItem>
                <RowItem class="row-span-2" title="修复照片" :is-show-border-bottom="false">
                  <template #text>
                    <img class="photo-thumb" :src="detail.repairPhoto" alt="" />
                    <!-- <ImgShowDisease v-if="3 > 2" class="photo-thumb" :doc-id="4749096" :is-view="true" />
                    <span v-else>--</span> -->
                  </template>
                </RowItem>
              </div>
            </div>

            <div class="disease-pop-top-right">
              <div class="process-size">
                <Process :result-value="processResult" />
              </div>
            </div>
          </div>

          <!-- 下：关联病害线索 -->
          <div class="disease-pop-bottom">
            <TopTitle title="关联病害线索" />
            <div class="clue-table-wrap">
              <TabCon :table-header="clueTableHeader" :table-data="clueTableData" height="105px" :is-show-index="true" :is-active-row="false" />
            </div>
          </div>
        </div>
      </template>
    </backgroundCon>
  </div>
</template>

<script setup lang="ts">
  import { h } from 'vue'
  import backgroundCon from '@/views/Screen/Components/PopWindows/Components/backgroundCon/indexNew.vue'
  import RowItem from '@/views/Screen/Components/PopWindows/Components/RowItem/index.vue'
  import TopTitle from '@/views/Screen/Components/PopWindows/Components/TopTitle/index.vue'
  import Process from '@/views/Screen/Components/PopWindows/Components/Process/index.vue'
  import TabCon from '@/views/Screen/Components/TabCon/index.vue'
  import ImgShowDisease from '@/views/Screen/Components/ImgShowDisease/index.vue'
  import placeholderImg from '@/assets/images/popWindows/closePopWindow.png'
  import imageIcon from '@/assets/images/popWindows/imageIcon.png'

  const props = defineProps({
    title: {
      type: String,
      default: ''
    },
    closePopWindow: {
      type: Function,
      default: () => {}
    },
    /** 详情数据，后续可接接口 */
    resultValue: {
      type: Object,
      default: () => ({})
    }
  })

  const close = () => {
    props.closePopWindow()
  }

  const detail = {
    proType: '市政',
    facilityType: '沥青混凝土面层',
    diseaseType: '网裂',
    severity: '重',
    roadName: 'xxx路',
    roadGrid: 'xxx路-xxx路',
    discoverTime: '2026/01/29 12:12:23',
    source: '智能检查-机动车',
    size: '3.5m²',
    diseasePhoto: imageIcon,
    highRisk: '否',
    strategy: '日常养护',
    repairStatus: '未维修',
    repairMethod: '--',
    repairTime: '2026/01/29 12:12:23',
    repairPhoto: imageIcon
  }

  const processResult = {
    collectTime: '2026-01-13 12:00:12',
    dispatchDate: '2026-01-13 12:00:12',
    finishDate: '2026-01-13 12:00:12',
    ...((props.resultValue as Record<string, unknown>) || {})
  }

  const clueTableHeader = [
    { label: '病害坐标', prop: 'coord' },
    { label: '日期', prop: 'date' },
    {
      label: '病害缩略图',
      prop: 'thumb',
      noTooltip: true,
      render: (renderH: typeof h, { row }: { row: { thumb: string } }) =>
        renderH('img', {
          class: 'clue-thumb',
          src: row.thumb,
          alt: ''
        })
    }
  ]

  const clueTableData = [
    { coord: '121.14,31.08', date: '2026-01-18 00:00:00', thumb: imageIcon },
    { coord: '121.15,31.09', date: '2026-01-18 00:00:00', thumb: imageIcon },
    { coord: '121.16,31.10', date: '2026-01-18 00:00:00', thumb: imageIcon }
  ]
</script>

<style scoped lang="scss">
  .DiseasePop {
    position: relative;
    width: 754px;
    max-height: 696px;

    /* 外层不要 auto，否则「整块弹窗」出现纵向滚动条 */
    overflow: hidden;

    /* 唯一子元素勿用 absolute，否则父级无高度，弹窗容器会变成 0 高 */
    .bgCon {
      position: relative;
      width: 100%;
    }
    :deep(.content) {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      max-height: calc(696px - 38px);
      overflow: hidden;
    }
  }
  .disease-pop-body {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-height: 0;
    max-height: calc(696px - 38px);
    padding-top: 8px;
    overflow: hidden;
  }
  .disease-pop-top {
    display: flex;
    flex: 1;
    gap: 8px;
    align-items: flex-start;
    min-height: 0;
    overflow: hidden;
  }
  .disease-pop-top-left {
    flex: 1;
    min-width: 0;
    min-height: 0;
    padding-right: 4px;

    /* 仅左侧信息区超出时滚动，避免整窗出现纵向条 */
    overflow: hidden auto;
  }
  .disease-pop-top-right {
    // flex: 0 0 177px;
    flex-shrink: 0;
    width: 177px;
    height: 413px;
    margin-top: 25px;
  }
  .process-size {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    width: 177px;
    height: 413px;
    overflow: hidden;

    /* Process 设计稿 350×1050，按高度缩放到 413px 高，宽度约 137px，居中于 177px 内 */
    :deep(.process-con) {
      flex-shrink: 0;

      // width: 350px;
      // height: 1050px;
      // padding: 48px 36px;
      transform: scale(calc(413 / 1050));
      transform-origin: top center;
    }
  }
  .disease-pop-bottom {
    flex-shrink: 0;
    width: 100%;

    // padding-top: 4px;
    // border-top: 1px solid rgb(0 128 128 / 35%);
  }
  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 8px;
    margin-bottom: 6px;
    :deep(.photo-in-row) {
      align-items: flex-start;
    }
  }
  .info-grid--compact {
    grid-template-columns: 1fr 1fr;
  }
  .val-strong {
    font-size: 14px;
    font-weight: 700;
    color: #ffffff;
  }
  .photo-thumb {
    display: block;
    width: 100px;
    height: 60px;
    margin-top: 4px;
    object-fit: cover;
    border: 1px solid rgb(0 206 234 / 40%);
    border-radius: 2px;
  }
  .clue-table-wrap {
    width: 100%;
    margin-top: 10px;
  }
  :deep(.clue-thumb) {
    width: 48px;
    height: 28px;
    vertical-align: middle;
    object-fit: cover;
    border-radius: 2px;
  }
  .top-title-pop {
    padding-top: 0;
    margin-bottom: 0;
  }
</style>
