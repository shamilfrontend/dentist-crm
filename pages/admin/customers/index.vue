<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Клиенты</h1>
        </v-col>
      </v-row>
      <v-row>
        <v-col>
          <add-customer @after-add-customer="handleAfterAddCustomer" />

          <v-simple-table v-if="isCustomersExist" class="mb-5">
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
                  <td :width="'70px'">{{ index + 1 }}</td>
                  <td>
                    <nuxt-link :to="`/admin/customers/${item._id}`">
                      {{ item.name }}
                    </nuxt-link>
                  </td>
                  <td>{{ item.phone }}</td>
                  <td :width="'200px'">
                    <div class="button-group">
                      <v-btn
                        @click="handleRecordClick(item._id)"
                        color="success"
                        class="mb-2"
                        block
                      >
                        Записать на прием
                      </v-btn>
                      <v-btn
                        @click="handleDeleteClick(item._id)"
                        :loading="isLoading"
                        color="error"
                        block
                      >
                        Удалить
                      </v-btn>
                    </div>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
          <p v-else>Список клиентов пуст</p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import AddCustomer from './components/AddCustomer'

export default {
  name: 'AdminCustomersPage',

  layout: 'admin',

  components: {
    AddCustomer
  },

  data: () => ({
    isLoading: false,
    customers: []
  }),

  computed: {
    isCustomersExist() {
      return Boolean(this.customers.length)
    }
  },

  async asyncData({ $axios }) {
    const customers = await $axios.$get('/api/v1/customer')
    return {
      customers
    }
  },

  methods: {
    handleRecordClick(id) {
      console.log('id', id)
    },

    async handleDeleteClick(id) {
      const confirm = await this.$confirm(
        'Вы действительно хотите удалить клиента?'
      )
      if (!confirm) {
        this.$notify({
          group: 'admin',
          type: 'warn',
          text: 'Удаление клиента отменено'
        })
        return
      }
      try {
        this.isLoading = true

        const { message } = await this.$axios.$delete(`/api/v1/customer/${id}`)
        this.customers = this.customers.filter(
          (customer) => customer._id !== id
        )

        this.$notify({
          group: 'admin',
          type: 'success',
          text: message
        })
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: 'Ошибка при удалении клиента'
        })
      }

      this.isLoading = false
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
