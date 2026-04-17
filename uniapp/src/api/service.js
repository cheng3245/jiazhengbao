/**
 * 服务相关 API
 */
import { get, post } from './request'

// 获取服务分类列表
export function getCategories() {
  return get('/api/category/list')
}

// 获取服务列表（支持分类筛选、分页）
export function getServiceList(params = {}) {
  return get('/api/service/list', params)
}

// 获取服务详情
export function getServiceDetail(id) {
  return get(`/api/service/detail/${id}`)
}

// 获取热门服务
export function getHotServices(params = {}) {
  return get('/api/service/hot', params)
}

// 搜索服务
export function searchServices(keyword, params = {}) {
  return get('/api/service/search', { keyword, ...params })
}

// 收藏/取消收藏服务
export function toggleFavorite(serviceId, status) {
  return post('/api/service/favorite', { serviceId, status })
}

// 获取收藏列表
export function getFavorites() {
  return get('/api/service/favorites')
}

// 获取师傅列表
export function getWorkerList(params = {}) {
  return get('/api/worker/list', params)
}

// 获取师傅详情
export function getWorkerDetail(workerId) {
  return get(`/api/worker/detail/${workerId}`)
}
