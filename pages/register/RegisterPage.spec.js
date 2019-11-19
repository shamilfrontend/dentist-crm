import Vue from 'vue'
import Vuetify from 'vuetify'
import { shallowMount } from '@vue/test-utils'

import Component from './index'

Vue.use(Vuetify)

describe('RegisterPage', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(Component, {
      mocks: {
        $router: {
          push: () => {}
        },
        $refs: {
          form: {
            validate: () => {}
          }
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
        wrapper.vm.$refs = {
          form: {
            validate: () => true
          }
        }
        wrapper.vm.$router.push = spy
        wrapper.setData({
          form: {
            email: 'aaa@aaa.ru',
            password: '111111'
          }
        })
        wrapper.vm.handleLoginClick()
        expect(spy).toBeCalled()
      })
    })
  })
})
