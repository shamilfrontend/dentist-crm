import Vue from 'vue'
import VuetifyConfirm from 'vuetify-confirm'

export default ({ app }) => {
  Vue.use(VuetifyConfirm, {
    vuetify: app.vuetify,
    buttonTrueText: 'Да',
    buttonFalseText: 'Отмена',
    color: 'warning',
    title: 'Предупреждение',
    width: 320,
    property: '$confirm'
  })
}
