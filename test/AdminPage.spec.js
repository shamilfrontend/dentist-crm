import { mount } from '@vue/test-utils'
import AdminPage from '@/pages/admin/index.vue'

describe('AdminPage', () => {
  test('is a Vue instance', () => {
    const wrapper = mount(AdminPage)
    expect(wrapper.isVueInstance()).toBeTruthy()
  })
})
