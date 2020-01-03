<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Клиенты</h1>

    <add-customer @after-add-customer="handleAfterAddCustomer" />

    <v-simple-table class="mb-5">
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-left">№</th>
            <th class="text-left">Имя</th>
            <th class="text-left">Телефон</th>
            <th class="text-left">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in customers" :key="index">
            <td width="100px">{{ index + 1 }}</td>
            <td>
              <nuxt-link :to="`/admin/customers/${item._id}`">
                {{ item.name }}
              </nuxt-link>
            </td>
            <td>{{ item.phone }}</td>
            <td width="200px">
              <div class="button-group">
                <v-btn
                  @click="handleOpenClientClick(item._id)"
                  color="primary"
                  class="mb-2"
                >
                  Открыть
                </v-btn>
                <v-btn @click="handleDeleteClientClick(item._id)" color="error">
                  Удалить
                </v-btn>
              </div>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <v-snackbar v-model="snackbar" :timeout="3000" :top="true" :right="true">
      {{ notifyText }}
    </v-snackbar>
  </div>
</template>

<script>
import AddCustomer from './components/AddCustomer'

export default {
  name: 'Customers',

  layout: 'admin',

  components: {
    AddCustomer
  },

  data() {
    return {
      notify: {
        shown: false,
        text: '',
        color: ''
      },
      snackbar: false,
      notifyText: '',
      color: '',
      timeout: 30000,
      customers: []
    }
  },

  async asyncData({ $axios }) {
    const customers = await $axios.$get('/api/v1/customer')
    return {
      customers
    }
  },

  methods: {
    handleOpenClientClick(id) {
      this.$router.push(`/admin/customers/${id}`)
    },
    async handleDeleteClientClick(id) {
      // отправь запрос удаления и получи результат сообщения
      const { message } = await this.$axios.$delete(`/api/v1/customer/${id}`)
      // отфильтровать всех кроме удаленного
      this.customers = this.customers.filter((customer) => customer._id !== id)
      // уведомление
      this.notifyText = message
      this.snackbar = true
    },
    handleAfterAddCustomer(newCustomer) {
      this.customers.push(newCustomer)
    }
  }
}
</script>

<style lang="scss" scoped>
.button-group {
  padding: 10px 0;
}
</style>
