import Vue from 'vue'
import Vuetify from 'vuetify'
import { shallowMount } from '@vue/test-utils'

import Component from './index'

Vue.use(Vuetify)

describe('LoginPage', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(Component, {
      mocks: {
        $router: {
          push: () => {}
        }
      }
    })
  })

  test('should match snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })

  describe('methods', () => {
    describe('handleLoginClick', () => {
      test('should call $router push', () => {
        const spy = jest.fn()
        wrapper.vm.$router.push = spy
        wrapper.vm.handleLoginClick()
        expect(spy).toBeCalled()
      })
    })
  })
})
