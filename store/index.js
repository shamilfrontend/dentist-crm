const cleanNotifyData = () => ({
  shown: false,
  color: '',
  text: ''
})

export const state = () => ({
  notify: cleanNotifyData()
})

export const getters = {
  notify: (state) => state.notify
}

export const mutations = {
  setNotify: (state, { shown, color, text }) => {
    state.notify.shown = shown
    state.notify.color = color
    state.notify.text = text

    setTimeout(() => {
      state.notify.shown = false
    }, 3000)
  }
}

export const actions = {
  // nuxtServerInit({ dispatch }) {
  //   dispatch('auth/autoLogin')
  // }
}
