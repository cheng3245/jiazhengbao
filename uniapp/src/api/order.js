/**
 * 订单相关 API
 */
import { get, post } from './request'

// 获取订单列表
export function getOrderList(params = {}) {
  return get('/api/order/list', params)
}

// 获取订单详情
export function getOrderDetail(orderId) {
  return get(`/api/order/detail/${orderId}`)
}

// 创建订单
export function createOrder(data = {}) {
  return post('/api/order/create', data)
}

// 取消订单
export function cancelOrder(orderId, reason) {
  return post('/api/order/cancel', { orderId, reason })
}

// 确认完成
export function confirmOrder(orderId) {
  return post('/api/order/confirm', { orderId })
}

// 获取订单跟踪信息
export function getOrderTracking(orderId) {
  return get(`/api/order/tracking/${orderId}`)
}

// 评价订单
export function rateOrder(orderId, data) {
  return post('/api/order/rate', { orderId, ...data })
}

// 获取可用的优惠券
export function getAvailableCoupons(orderAmount) {
  return get('/api/coupon/available', { amount: orderAmount })
}

// 获取用户优惠券列表
export function getMyCoupons(status = 'unused') {
  return get('/api/coupon/my', { status })
}
