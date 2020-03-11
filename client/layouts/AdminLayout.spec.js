import Vue from 'vue'
import Vuetify from 'vuetify'
import { shallowMount } from '@vue/test-utils'

import Component from './admin'

Vue.use(Vuetify)

describe('AdminLayout', () => {
  let wrapper
  let vuetify

  beforeEach(() => {
    vuetify = new Vuetify()
    wrapper = shallowMount(Component, {
      vuetify,
      mocks: {
        $router: {
          push: () => {}
        }
      },
      stubs: ['nuxt']
    })
  })

  test('should match snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })

  describe('methods', () => {
    describe('handleLogoutClick', () => {
      test('should call $router push', () => {
        const spy = jest.fn()
        wrapper.vm.$router.push = spy
        wrapper.vm.handleLogoutClick()
        expect(spy).toBeCalled()
      })
    })
  })
})
