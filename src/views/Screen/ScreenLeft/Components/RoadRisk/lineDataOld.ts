export type RoadRiskLevel = 'low' | 'medium' | 'high'

export type LngLat = { lng: number; lat: number }

export type RoadRiskSegment = {
  level: RoadRiskLevel
  path: LngLat[]
}

import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod'

function generateRoadLinePoints(count: number): LngLat[] {
  // 上海附近（约 121.55, 31.21）生成一条平滑曲线线路（先按 GCJ-02 生成，再转 BD-09 供百度地图使用）
  const start = { lng: 121.55, lat: 31.21 }
  const dLng = 0.00055
  const dLat = 0.00032

  return Array.from({ length: count }, (_, i) => {
    // 轻微摆动，避免完全直线
    const t = i / 12
    const wobbleLng = Math.sin(t) * 0.00025
    const wobbleLat = Math.cos(t * 0.9) * 0.00018
    const gcjLng = Number((start.lng + i * dLng + wobbleLng).toFixed(6))
    const gcjLat = Number((start.lat + i * dLat + wobbleLat).toFixed(6))
    const [bdLng, bdLat] = gcj02tobd09(gcjLng, gcjLat)
    return {
      lng: Number(bdLng.toFixed(6)),
      lat: Number(bdLat.toFixed(6))
    }
  })
}

/**
 * 默认底部线路 + 分等级线路数据（先写死，后续替换为接口返回）
 * 坐标范围：上海附近（约 121.55, 31.21）
 */
const DEFAULT_POINT_COUNT = 500
const defaultPath = generateRoadLinePoints(DEFAULT_POINT_COUNT)
const seg1End = Math.floor(DEFAULT_POINT_COUNT / 3)
const seg2End = Math.floor((DEFAULT_POINT_COUNT * 2) / 3)

export const roadRiskLineData: {
  defaultPath: LngLat[]
  segments: RoadRiskSegment[]
} = {
  defaultPath,
  segments: [
    {
      level: 'low',
      path: defaultPath.slice(0, seg1End + 1)
    },
    {
      level: 'medium',
      path: defaultPath.slice(seg1End, seg2End + 1)
    },
    {
      level: 'high',
      path: defaultPath.slice(seg2End)
    }
  ]
}

