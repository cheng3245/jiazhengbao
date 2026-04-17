/**
 * 用户状态管理
 */
import { defineStore } from 'pinia'
import { getUserInfo, wxLogin } from '@/api/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: uni.getStorageSync('token') || '',
    userInfo: null,
    isLoggedIn: false
  }),

  getters: {
    avatar: (state) => state.userInfo?.avatar || '/static/avatar-default.png',
    nickname: (state) => state.userInfo?.nickname || '未登录',
    isVip: (state) => state.userInfo?.vipLevel > 0
  },

  actions: {
    // 微信一键登录
    async login() {
      try {
        // 1. 获取 code
        const { code } = await new Promise((resolve, reject) => {
          uni.login({
            provider: 'weixin',
            success: (res) => resolve(res),
            fail: (err) => reject(err)
          })
        })

        // 2. 发送到后端换取 token
        const token = await wxLogin(code)
        this.token = token
        this.isLoggedIn = true
        uni.setStorageSync('token', token)

        // 3. 获取用户信息
        await this.fetchUserInfo()

        return { success: true }
      } catch (e) {
        console.error('登录失败', e)
        return { success: false, message: e.message || '登录失败' }
      }
    },

    // 获取用户信息
    async fetchUserInfo() {
      try {
        const info = await getUserInfo()
        this.userInfo = info
        return info
      } catch (e) {
        console.error('获取用户信息失败', e)
      }
    },

    // 退出登录
    logout() {
      this.token = ''
      this.userInfo = null
      this.isLoggedIn = false
      uni.removeStorageSync('token')
    }
  }
})
