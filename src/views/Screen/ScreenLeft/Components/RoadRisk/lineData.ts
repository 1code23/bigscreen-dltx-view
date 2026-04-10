export type RoadRiskLevel = 'low' | 'medium' | 'high'

export type LngLat = { lng: number; lat: number }

export type RoadRiskSegment = {
  level: RoadRiskLevel
  path: LngLat[]
}

import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod'

type GcjLngLat = { lng: number; lat: number }

function toBd09(point: GcjLngLat): LngLat {
  const [bdLng, bdLat] = gcj02tobd09(point.lng, point.lat)
  return {
    lng: Number(bdLng.toFixed(6)),
    lat: Number(bdLat.toFixed(6))
  }
}

function generateLineOnSegment(origin: GcjLngLat, dest: GcjLngLat, stepLng = 0.0005): LngLat[] {
  // 在 GCJ-02 坐标上生成直线点列，再转 BD-09 供百度地图绘制
  const dlng = dest.lng - origin.lng
  const dlat = dest.lat - origin.lat

  const stepsByLng = stepLng > 0 ? Math.ceil(Math.abs(dlng) / stepLng) : 1
  const steps = Math.max(1, stepsByLng)

  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const gcj = {
      lng: Number((origin.lng + dlng * t).toFixed(6)),
      lat: Number((origin.lat + dlat * t).toFixed(6))
    }
    return toBd09(gcj)
  })
}

/**
 * 默认底部线路 + 分等级线路数据（先写死，后续替换为接口返回）
 * 坐标范围：GCJ-02 线段（121.55303377,31.22366669 -> 121.55416857,31.22），绘制使用 BD-09
 */
export const roadRiskLineData: {
  defaultPath: LngLat[]
  segments: RoadRiskSegment[]
} = {
  defaultPath: (() => {
    const origin = { lng: 121.55303377, lat: 31.22366669 }
    const dest = { lng: 121.55416857, lat: 31.22064862 }
    // 步长可调：越小点越密，线越平滑
    return generateLineOnSegment(origin, dest, 0.0005)
  })(),
  segments: (() => {
    const origin = { lng: 121.55303377, lat: 31.22366669 }
    const dest = { lng: 121.55416857, lat: 31.22064862 }
    const path = generateLineOnSegment(origin, dest, 0.0005)
    const n = path.length
    const seg1End = Math.floor(n / 3)
    const seg2End = Math.floor((n * 2) / 3)
    return [
      { level: 'low' as const, path: path.slice(0, seg1End + 1) },
      { level: 'medium' as const, path: path.slice(seg1End, seg2End + 1) },
      { level: 'high' as const, path: path.slice(seg2End) }
    ]
  })()
}

