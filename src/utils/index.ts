/*
 * @Author: lugege 2307332659@qq.com
 * @Date: 2025-10-24 17:29:40
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-04 14:52:50
 * @FilePath: \bigscreen-dltx-view\src\utils\index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import moment from 'moment'

import useStore from '@/store'
import lib from '@/utils/lib'
/**
 * 判断是否为空
 */
export const isEmpty = (value: any) => {
  return [null, undefined, ''].includes(value)
}
/**
 * @description: 获取某个文件夹下的所有图片
 * @param {Object} iconModules 异步迭代器对象
 * @return {Object} 图片路径对象
 */
export function getIconData(iconModules: Record<string, { default: string }>): Record<string, string> {
  const iconData: Record<string, string> = {}
  const keys = Object.keys(iconModules)
  for (const key of keys) {
    const iconName =
      key
        .split('/')
        .pop()
        ?.replace(/\.\w+$/, '') || ''
    iconData[iconName] = iconModules[key].default
  }
  return iconData
}
/** 根据字典父code和子code 获取名字 */
export function getNameByCode(code: string, parentCode: any) {
  interface Item {
    code: string
    name: string
  }
  const dictStore = useStore().storeDictionary
  const dic = dictStore.dictMapGetter[parentCode]
  if (!(dic && dic[0])) return ''
  return dic.find((item: Item) => item.code === code) ? dic.find((item: Item) => item.code.toString() === code.toString()).name : ''
}
/**
 * @description: 导入某个文件夹下的所有组件
 * @param {Object} modulesFiles 异步迭代器对象
 * @param {Object} app 当前组件的vue实例
 */
export function setComponents(modulesFiles: Record<string, { default: any }>, app: any): void {
  const components: Record<string, any> = {}
  const keys = Object.keys(modulesFiles)
  for (const key of keys) {
    const splitArr = key.split('/')
    const componentName = splitArr[splitArr.length - 2]
    components[componentName] = modulesFiles[key].default
  }
  app.components = { ...app.components, ...components }
}

/**
 * @description: 获取assets静态资源
 * @param {string} url assets文件夹下的路径
 */
export const getAssetsFile = (url: string): string => {
  return new URL(`../assets/${url}`, import.meta.url).href
}

// 生成从minNum到maxNum的随机数
export function randomNum(minNum: number, maxNum?: number): number {
  switch (arguments.length) {
    case 1:
      return parseInt((Math.random() * minNum + 1).toString(), 10)
    case 2:
      return parseInt((Math.random() * (maxNum! - minNum + 1) + minNum).toString(), 10)
    default:
      return 0
  }
}

/**
 * @description: 对数组进行分组
 * @param {*} array 原数组
 * @param {*} groupSize 每组几个
 * @return {*} 分好组的数组
 */
export function groupArray<T>(array: T[], groupSize: number): T[][] {
  const groups: T[][] = []
  for (let i = 0; i < array.length; i += groupSize) {
    groups.push(array.slice(i, i + groupSize))
  }
  return groups
}

/**
 * @description: 当小数位数为0时，显示整数位  否则保留两位小数
 */
export function formatNumber(number: number): string {
  const roundedNumber = Math.round(number * 100) / 100 // 保留两位小数并四舍五入

  if (Number.isInteger(roundedNumber)) {
    return roundedNumber.toString() // 如果是整数，直接返回整数位
  } else {
    return roundedNumber.toFixed(2) // 如果有小数位，保留两位小数
  }
}

/**
 * 获取随机字符串
 * @param {number} length 最大为10
 * @returns string
 */
export function getRandomString(length: number): string {
  return Math.random()
    .toString(36)
    .slice(2, 2 + length)
}

/**
 * 把 assets 下的图片文件转换成 Base64，图片路径从 assets 开始
 */
export const convertImageToBase64 = (relativePath: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    try {
      // 使用 import 动态导入图片
      const imageUrl = new URL(`../assets/${relativePath}`, import.meta.url).href

      // 创建 Image 对象
      const img = new Image()
      img.src = imageUrl

      img.onload = () => {
        // 创建 Canvas 元素
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')

        if (!ctx) {
          reject(new Error('Failed to get canvas context'))
          return
        }

        // 设置 Canvas 尺寸
        canvas.width = img.width
        canvas.height = img.height

        // 将图像绘制到 Canvas 上
        ctx.drawImage(img, 0, 0)

        // 获取 Base64 数据并解析为 PNG
        const base64Data = canvas.toDataURL('image/png')
        resolve(base64Data)
      }

      img.onerror = (error) => {
        reject(new Error('Image loading failed: ' + error))
      }
    } catch (error) {
      console.error('Error converting image to Base64:', error)
      reject(error)
    }
  })
}

/** 通过code获取BIM信息 */
// export const getBimInfoByCode = async (code: string): Promise<any> => {
//   let bimInfo = null
//   if (lib.codeBimInfoMap.has(code)) {
//     bimInfo = lib.codeBimInfoMap.get(code)
//   } else {
//     bimInfo = await lib._engineController.getBimInfoByCode(code)
//     lib.codeBimInfoMap.set(code, bimInfo)
//   }
//   log.success(code, bimInfo)
//   return bimInfo
// }

// export const getBimInfoByCodeList = async (codeList: string[]): Promise<any[]> => {
//   const bimInfoList = await lib._engineController.getBimInfoByCodeList(codeList, lib.codeBimInfoMap)
//   return bimInfoList
// }

export const getImgUrlByDocIds = async (docIds: string[]): Promise<string> => {
  const res = (await lib.api.commonApi.getAttachList({ docIdList: [docIds] })) as any
  if (res.success && res.result) {
    return res.result.map((attach: any) => import.meta.env.VITE_DOC_URL + 'img/' + attach.fileName).join(',')
  }
  return ''
}

/**
 * @description: 格式化日期
 * @param {string | number} date 日期
 * @param {string} format 格式
 * @return {string} 格式化后的日期
 */
export const formatDate = (date: string | number, format: string = 'YYYY-MM-DD HH:mm:ss'): string => {
  if (!date) return ''
  return moment(date).format(format)
}

/**
 * 计算总金额
 */
export const getAmount = (price: number, quantity: number) => {
  if (isEmpty(price)) {
    return 0
  }
  // 精确计算并保留最多两位小数
  const amount = Math.round(quantity * price * 100) / 100
  return Number.isInteger(amount) ? amount : Number(amount.toFixed(2))
}
