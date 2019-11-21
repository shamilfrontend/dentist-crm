import { shallowMount } from '@vue/test-utils'

import Component from './index'

describe('AdminSettings', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(Component)
  })

  test('should match snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
  })
})
