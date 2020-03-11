<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Сотрудники</h1>
        </v-col>
      </v-row>
      <v-row>
        <v-col>
          <add-user @after-add-user="handleAfterAddUser" />

          <v-simple-table v-if="isUsersExist" class="mb-5">
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left">№</th>
                  <th class="text-left">Имя</th>
                  <th class="text-left">Email</th>
                  <th class="text-left">Телефон</th>
                  <th class="text-left">Роль</th>
                  <th class="text-left">Действия</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in users" :key="index">
                  <td :width="'100px'">{{ index + 1 }}</td>
                  <td>{{ item.name }}</td>
                  <td>{{ item.email }}</td>
                  <td>{{ item.phone }}</td>
                  <td>{{ displayRole(item.role) }}</td>
                  <td :width="'200px'">
                    <div class="button-group">
                      <v-btn
                        v-if="item.role !== 'admin'"
                        @click="handleAccessClick(item._id)"
                        :loading="isLoading"
                        color="primary"
                        class="mb-3"
                        block
                      >
                        Права доступа
                      </v-btn>
                      <v-btn
                        @click="handleDeleteUserClick(item._id)"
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
          <p v-else>Список сотрудников пуст</p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import AddUser from './components/AddUser'

export default {
  name: 'PageUsers',

  layout: 'admin',

  components: {
    AddUser
  },

  data: () => ({
    isLoading: false,
    users: []
  }),

  computed: {
    isUsersExist() {
      return Boolean(this.users.length)
    }
  },

  async asyncData({ $axios }) {
    const users = await $axios.$get('/api/v1/user')
    return {
      users
    }
  },

  methods: {
    handleAccessClick(id) {
      // eslint-disable-next-line no-console
      console.log('id', id)
    },

    async handleDeleteUserClick(id) {
      const confirm = await this.$confirm(
        'Вы действительно хотите удалить сотрудника?'
      )
      if (!confirm) {
        this.$notify({
          group: 'admin',
          type: 'warn',
          text: 'Удаление сотрудника отменено'
        })
        return
      }

      this.isLoading = true

      try {
        const { message } = await this.$axios.$delete(`/api/v1/user/${id}`)

        this.users = this.users.filter((user) => user._id !== id)

        this.$notify({
          group: 'admin',
          type: 'success',
          text: message
        })
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: e.message
        })
      }

      this.isLoading = false
    },

    displayRole(role) {
      switch (role) {
        default:
        case 'manager':
          return 'Менеджер'
        case 'admin':
          return 'Администратор'
      }
    },

    handleAfterAddUser(newUser) {
      this.users.push(newUser)
    }
  }
}
</script>

<style lang="scss" scoped>
.button-group {
  padding: 15px 0;
}
</style>
