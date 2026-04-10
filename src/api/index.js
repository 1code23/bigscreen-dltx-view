import request from '@/utils/request'

export const commonApi = {
  getServerUrl: (params) => request({ url: 'rest/doc/serverUrl', method: 'post', data: params }), // 获取前缀
  getDictMap: (params) => requestApi('rest/dic/getDicMap', params), // 获取所有字典map对象
  getAttachList: (params) => requestApi('rest/docDiy/attachList', params), // 获取附件列表
  attachList: (params) => requestApi('rest/docDiy/attachList', params) // 获取文件
}

/**
 * POST方法请求接口
 * @param url
 * @param params
 * @param signal 需要取消请求时，传new AbortController()对象中的signal，文档：https://axios-http.com/zh/docs/cancellation
 * @returns
 */
export const requestApi = (url, params, signal = null, customHeaders = null) => {
  return request({
    url,
    method: 'post',
    data: params,
    signal,
    customHeaders
  })
}

