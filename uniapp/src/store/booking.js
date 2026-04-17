/**
 * 预约状态管理
 */
import { defineStore } from 'pinia'

export const useBookingStore = defineStore('booking', {
  state: () => ({
    // 选中的服务
    service: null,
    // 规格
    specHours: '4h',
    specHoursPrice: 189,
    areaExtra: 0,
    // 预约信息
    selectedDate: null,
    selectedTime: null,
    // 地址
    address: null,
    // 备注
    remark: '',
    // 优惠券
    selectedCoupon: null,
    // 师傅
    preferredWorker: null
  }),

  getters: {
    // 计算总价
    totalPrice(state) {
      const base = state.specHoursPrice + state.areaExtra
      const workerFee = state.preferredWorker ? 20 : 0
      const couponDiscount = state.selectedCoupon?.amount || 0
      return Math.max(0, base + workerFee - couponDiscount)
    },

    // 是否可提交
    canSubmit(state) {
      return state.service &&
        state.selectedDate &&
        state.selectedTime &&
        state.address
    }
  },

  actions: {
    // 选择服务
    setService(service) {
      this.service = service
      this.specHoursPrice = service.price
    },

    // 选择规格
    setSpec(spec, price) {
      this.specHours = spec
      this.specHoursPrice = price
    },

    // 选择日期时间
    setDateTime(date, time) {
      this.selectedDate = date
      this.selectedTime = time
    },

    // 设置地址
    setAddress(address) {
      this.address = address
    },

    // 选择优惠券
    setCoupon(coupon) {
      this.selectedCoupon = coupon
    },

    // 选择师傅
    setWorker(worker) {
      this.preferredWorker = worker
    },

    // 重置
    reset() {
      this.service = null
      this.specHours = '4h'
      this.specHoursPrice = 189
      this.areaExtra = 0
      this.selectedDate = null
      this.selectedTime = null
      this.address = null
      this.remark = ''
      this.selectedCoupon = null
      this.preferredWorker = null
    }
  }
})
