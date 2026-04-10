<!-- 诊断记录（道路风险-等级线路点击）：壳子同 backgroundCon，表格使用 TabCon -->
<template>
  <div class="DiagnosticRecordPop">
    <backgroundCon title="诊断记录" class="bgCon" @close="close">
      <template #content>
        <div class="diagnostic-body">
          <TabCon
            :table-header="tableHeader"
            :table-data="tableData"
            height="118px"
            :is-active-row="false"
            marginbottom="4px"
            row-min-height="36px" />
        </div>
      </template>
    </backgroundCon>
  </div>
</template>

<script setup lang="ts">
  import backgroundCon from '@/views/Screen/Components/PopWindows/Components/backgroundCon/indexNew.vue'
  import TabCon from '@/views/Screen/Components/TabCon/index.vue'

  type DiagnosticRow = {
    time: string
    type: string
    result: string
  }

  const props = withDefaults(
    defineProps<{
      closePopWindow?: () => void
      riskLevel?: string
      records?: DiagnosticRow[]
    }>(),
    {
      closePopWindow: () => {},
      riskLevel: '',
      records: undefined
    }
  )

  const close = () => {
    props.closePopWindow()
  }

  /** 与原型一致的默认行数据 */
  const defaultRows: DiagnosticRow[] = [
    { time: '2026-09-30 18:00:00', type: '人工巡检', result: '路面巡视正常' },
    { time: '2026-09-30 18:00:00', type: 'CCTV管道监测', result: '破损' },
    { time: '2026-09-30 18:00:00', type: '雷达探测', result: '地下探测存在轻微空洞' }
  ]

  const tableHeader = [
    { label: '时间', prop: 'time' },
    { label: '诊断类型', prop: 'type' },
    { label: '诊断结果', prop: 'result' }
  ]

  const tableData = computed(() => {
    const rows = props.records?.length ? props.records : defaultRows
    return rows.map((r) => ({
      time: r.time,
      type: r.type,
      result: r.result
    }))
  })
</script>

<style scoped lang="scss">
  .DiagnosticRecordPop {
    position: relative;
    width: 560px;
    .bgCon {
      position: relative;
      width: 100%;
    }
    :deep(.content) {
      box-sizing: border-box;
      min-height: 0;
      padding: 8px 12px 14px;
    }
  }
  .diagnostic-body {
    width: 100%;
    padding-top: 4px;
    :deep(.table-con-container) {
      padding: 4px 2px 4px 3px;
    }
  }
</style>

<!-- TabCon 的 tooltip 通过 teleport 挂到 body，但 z-index 需高于 showPopWindowV2 的 9999，否则气泡像在弹窗边缘被「裁掉」 -->
<style lang="scss">
  .el-popper.table-con-pop {
    z-index: 10050 !important;
  }
</style>
