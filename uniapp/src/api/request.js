/**
 * API 统一请求封装
 * 开发环境默认连接本地后端: http://localhost:3000
 * 生产环境替换为真实后端地址
 */

const BASE_URL = 'http://localhost:3000'

/**
 * 请求封装
 * @param {string} url - 请求路径
 * @param {object} options - 请求配置
 */
async function request(url, options = {}) {
  const {
    method = 'GET',
    data = {},
    header = {},
    loading = true,
    loadingText = '加载中...'
  } = options

  if (loading) {
    uni.showLoading({ title: loadingText, mask: true })
  }

  const token = uni.getStorageSync('token')

  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        'X-User-Id': token || 'default_user', // 演示模式传 userId
        ...header
      },
      success: (res) => {
        if (loading) uni.hideLoading()

        if (res.statusCode === 200) {
          if (res.data.code === 0 || res.data.success) {
            resolve(res.data.data)
          } else {
            if (res.data.code === 401) {
              uni.removeStorageSync('token')
              uni.reLaunch({ url: '/pages/mine/index' })
            } else {
              uni.showToast({ title: res.data.message || '请求失败', icon: 'none' })
              reject(res.data)
            }
          }
        } else {
          uni.showToast({ title: '网络错误', icon: 'none' })
          reject(res)
        }
      },
      fail: (err) => {
        if (loading) uni.hideLoading()
        // 网络错误时显示友好提示
        uni.showToast({
          title: '网络连接失败，请检查后端服务是否启动',
          icon: 'none',
          duration: 2000
        })
        reject(err)
      }
    })
  })
}

// GET 快捷方法
export function get(url, data, options = {}) {
  return request(url, { ...options, method: 'GET', data })
}

// POST 快捷方法
export function post(url, data, options = {}) {
  return request(url, { ...options, method: 'POST', data })
}

// 上传文件
export function upload(url, filePath, formData = {}) {
  return new Promise((resolve, reject) => {
    uni.showLoading({ title: '上传中...', mask: true })
    const token = uni.getStorageSync('token')

    uni.uploadFile({
      url: BASE_URL + url,
      filePath,
      name: 'file',
      formData,
      header: {
        'Authorization': token ? `Bearer ${token}` : '',
        'X-User-Id': token || 'default_user'
      },
      success: (res) => {
        uni.hideLoading()
        const data = JSON.parse(res.data)
        if (data.code === 0) {
          resolve(data.data)
        } else {
          uni.showToast({ title: data.message || '上传失败', icon: 'none' })
          reject(data)
        }
      },
      fail: (err) => {
        uni.hideLoading()
        uni.showToast({ title: '上传异常', icon: 'none' })
        reject(err)
      }
    })
  })
}

// 微信支付
export function wxPay(orderId, totalFee) {
  return new Promise(async (resolve, reject) => {
    try {
      const payInfo = await post('/api/order/create-pay', { orderId, totalFee })
      uni.requestPayment({
        provider: 'wxpay',
        timeStamp: payInfo.timeStamp,
        nonceStr: payInfo.nonceStr,
        package: payInfo.package,
        signType: payInfo.signType,
        paySign: payInfo.paySign,
        success: () => resolve({ success: true }),
        fail: (err) => reject({ success: false, message: '支付取消', err })
      })
    } catch (e) {
      reject(e)
    }
  })
}

export default { request, get, post, upload, wxPay }
