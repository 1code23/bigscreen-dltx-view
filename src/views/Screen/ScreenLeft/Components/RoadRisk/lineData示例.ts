export type RoadRiskLevel = 'low' | 'medium' | 'high'

export type LngLat = { lng: number; lat: number }

export type RoadRiskSegment = {
  level: RoadRiskLevel
  path: LngLat[]
}

/**
 * 默认底部线路 + 分等级线路数据（先写死，后续替换为接口返回）
 * 坐标范围：上海附近（约 121.14, 31.08）
 */
export const roadRiskLineData: {
  defaultPath: LngLat[]
  segments: RoadRiskSegment[]
} = {
  defaultPath: [
    { lng: 121.120, lat: 31.060 },
    { lng: 121.132, lat: 31.068 },
    { lng: 121.145, lat: 31.075 },
    { lng: 121.158, lat: 31.082 },
    { lng: 121.172, lat: 31.090 }
  ],
  segments: [
    {
      level: 'low',
      path: [
        { lng: 121.120, lat: 31.060 },
        { lng: 121.132, lat: 31.068 }
      ]
    },
    {
      level: 'medium',
      path: [
        { lng: 121.132, lat: 31.068 },
        { lng: 121.158, lat: 31.082 }
      ]
    },
    {
      level: 'high',
      path: [
        { lng: 121.158, lat: 31.082 },
        { lng: 121.172, lat: 31.090 }
      ]
    }
  ]
}

