<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Клиенты</h1>

    <v-simple-table class="mb-5">
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-left">№</th>
            <th class="text-left">Фотография</th>
            <th class="text-left">Имя</th>
            <th class="text-left">Телефон</th>
            <th class="text-left">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in customers" :key="index">
            <td width="100px">{{ index + 1 }}</td>
            <td width="150px">
              <img :src="item.imageUrl" :alt="item.name" />
            </td>
            <td>
              <nuxt-link :to="`/admin/customers/${item._id}`">
                {{ item.name }}
              </nuxt-link>
            </td>
            <td>{{ item.phone }}</td>
            <td width="200px">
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
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <!--    <div class="text-center">-->
    <!--      <v-pagination-->
    <!--        v-model="page"-->
    <!--        :length="customers.length / visible"-->
    <!--        :total-visible="visible"-->
    <!--      />-->
    <!--    </div>-->

    <v-snackbar v-model="snackbar" :timeout="3000" :top="true" :right="true">
      {{ notifyText }}
    </v-snackbar>

    <add-customer @after-add-customer="handleAfterAddCustomer" />
  </div>
</template>

<script>
import AddCustomer from '@/components/admin/AddCustomer'

export default {
  name: 'Customers',

  layout: 'admin',

  components: {
    AddCustomer
  },

  data() {
    return {
      page: 1,
      visible: 7,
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
