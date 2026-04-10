/*
 * @Description: 登录相关接口
 * @Autor: qian
 * @Date: 2023-06-13 15:08:20
 * @LastEditors: qian
 * @LastEditTime: 2023-06-13 15:08:29
 */
import request from '@/utils/request'

export function login() {
  return {
    loginByUsername: (param) =>
      request({
        url: '/login',
        method: 'post',
        data: param
      })
  }
}
