<template>
  <div>
    <!--  кнопка добавления  -->
    <v-btn @click="dialog = !dialog" bottom color="pink" dark fab fixed right>
      <v-icon>mdi-plus</v-icon>
    </v-btn>

    <!--  модальное окно  -->
    <v-dialog v-model="dialog" width="420px">
      <v-card>
        <v-card-title class="grey darken-2">
          Создать клиента
        </v-card-title>
        <v-container>
          <v-row class="mx-2">
            <v-col cols="12">
              <v-text-field v-model="form.name" placeholder="Имя клиента" />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="form.phone"
                type="tel"
                placeholder="Номер телефона"
              />
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions>
          <v-btn @click="dialog = false" text color="error">Отмена</v-btn>
          <v-btn @click="handleAddCustomerClick" text color="primary">
            Добавить
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :timeout="3000" :top="true" :right="true">
      Клиент успешно добавлен
    </v-snackbar>
  </div>
</template>

<script>
export default {
  name: 'AddCustomer',

  data() {
    return {
      dialog: false,
      snackbar: false,
      form: {
        name: '',
        phone: ''
      }
    }
  },

  methods: {
    async handleAddCustomerClick() {
      try {
        // добавляем клиента в базу
        const customer = await this.$axios.$post('/api/v1/customer', this.form)
        // показываем уведомление
        this.snackbar = true
        // сообщить родительскому компоненту об изменении
        this.$emit('after-add-customer', customer)
        // закрываем модальное
        this.dialog = false
        // очистим форму
        this.form.name = ''
        this.form.phone = ''
      } catch (e) {}
    }
  }
}
</script>

<style lang="scss" scoped></style>
