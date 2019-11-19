import Vue from 'vue'
import Vuetify from 'vuetify'
import { shallowMount } from '@vue/test-utils'

import Component from './empty'

Vue.use(Vuetify)

describe('EmptyLayout', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(Component, {
      stubs: ['nuxt']
    })
  })

  test('should match snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })
})
