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
    wrapper = shallowMount(Component, {
      mocks: {
        $router: {
          push: () => {}
        }
      }
    })
  })

  // тест снимка кода (snapshot)
  test('should match snapshot', () => {
    // expect - функция проверки чего-либо
    expect(wrapper.html()).toMatchSnapshot()
  })
  /*
const spy = jest.fn();
wrapper.vm.$router.push = spy;
wrapper.vm.handleOpenClientClick();
expect(spy).toBeCalled();
  */

  // Категория для методов
  describe('methods', () => {
    describe('handleOpenClientClick', () => {
      test('should call $router.push', () => {
        // создаем шпиона чтобы отследить вызов
        const spy = jest.fn()
        // цепляем шпиона
        wrapper.vm.$router.push = spy
        // вызов метода
        wrapper.vm.handleOpenClientClick(1)
        // проверяем вызвался ли шпион
        expect(spy).toBeCalled()
      })
    })
  })
})
