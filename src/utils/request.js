/*
 * @Author: lugege 2307332659@qq.com
 * @Date: 2025-10-24 17:29:40
 * @LastEditors: qianlong
 * @LastEditTime: 2026-02-05 10:03:43
 * @FilePath: \bigscreen-dltx-view\src\utils\request.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { getToken, removeToken, setToken } from '@/utils/auth'
import axios from 'axios'
// create an axios instance
const service = axios.create({
  timeout: 0 // request timeout
  // baseURL: process.env.ADMIN_SERVER
})

// 请求前拦截
service.interceptors.request.use(
  (config) => {
    config.baseURL = import.meta.env.VITE_BASE_URL
    let token = getToken()
    if (!token) {
      // 获取当前 URL 的哈希部分
      const hash = window.location.hash
      // 创建一个 URLSearchParams 实例来解析哈希中的查询参数
      const params = new URLSearchParams(hash.split('?')[1])
      // 从参数中获取 token
      token = params.get('token')
    }
    // const token = '5adeb796-9b8a-4213-81e7-fe6875342d26'
    if (token) {
      config.headers['x-auth-token'] = token
    }
    setToken(token)
    if (config.data && config.data.projectId === undefined) {
      // config.data.projectId = 1
    }
    return config
  },
  (error) => {
    // Do something with request error
    // console.log(error) // for debug
    Promise.reject(error)
  }
)

// 去请求后拦截
service.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res.status === 1001) {
      // router.push({ path: '/login' })
      // removeToken()
      // window.open(import.meta.env.VITE_PLATEFORM_URL, '_self')
    }
    return res
  },
  (error) => {
    // console.log('err' + error) // for debug
    return Promise.reject(error)
  }
)
export default service
