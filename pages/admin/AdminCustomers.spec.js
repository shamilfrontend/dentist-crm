import Vue from 'vue'
import Vuetify from 'vuetify'
import { shallowMount } from '@vue/test-utils'

import Component from './customers'

Vue.use(Vuetify)

describe('AdminPage', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(Component)
  })

  test('should match snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })
})
