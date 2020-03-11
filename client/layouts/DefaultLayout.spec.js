import Vue from 'vue'
import Vuetify from 'vuetify'
import { shallowMount } from '@vue/test-utils'

import Component from './default'

Vue.use(Vuetify)

describe('DefaultLayout', () => {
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
