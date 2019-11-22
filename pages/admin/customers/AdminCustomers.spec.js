// Импортирую Вью и Вьютифай
import Vue from 'vue'
import Vuetify from 'vuetify'

// получаю функцию из теста, которая создаст имитацию компонент
import { shallowMount } from '@vue/test-utils'

// импортируем компонент, который хотим протестировать
import Component from './index'

// просим вью, использовать Вьютифай
Vue.use(Vuetify)

// добавляю функцию require для теста, т.к. в компоненте такая функция есть
global.require = () => {}

/*
describe - категория для тестов
test - сам по себе тест, определенного функционала
*/

describe('AdminCustomers', () => {
  // переменная для компонента, сюда будет помещен код компонента
  let wrapper

  // каждый прогон теста
  beforeEach(() => {
    // заново просим создаст компонент, при каждом запуске теста
    wrapper = shallowMount(Component)
  })

  // тест снимка кода (snapshot)
  test('should match snapshot', () => {
    // expect - функция проверки чего-либо
    expect(wrapper.html()).toMatchSnapshot()
  })
})
