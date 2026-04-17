/**
 * 用户相关 API
 */
import { get, post } from './request'

// 微信登录
export function wxLogin(code) {
  return post('/api/user/wx-login', { code })
}

// 获取用户信息
export function getUserInfo() {
  return get('/api/user/info')
}

// 更新用户信息
export function updateUserInfo(data) {
  return post('/api/user/update', data)
}

// 获取用户地址列表
export function getAddressList() {
  return get('/api/address/list')
}

// 添加地址
export function addAddress(data) {
  return post('/api/address/add', data)
}

// 更新地址
export function updateAddress(data) {
  return post('/api/address/update', data)
}

// 删除地址
export function deleteAddress(id) {
  return post('/api/address/delete', { id })
}

// 设置默认地址
export function setDefaultAddress(id) {
  return post('/api/address/set-default', { id })
}
