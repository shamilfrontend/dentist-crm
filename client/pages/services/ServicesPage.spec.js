import Vue from 'vue'
import Vuetify from 'vuetify'

import { shallowMount } from '@vue/test-utils'

import Component from './index'

Vue.use(Vuetify)

describe('ServicesPage', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(Component)
  })

  test('should match snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })
})
