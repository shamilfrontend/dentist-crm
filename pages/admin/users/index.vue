<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Сотрудники</h1>

    <add-user @after-add-user="handleAfterAddUser" />

    <v-simple-table class="mb-5">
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
            <td width="100px">{{ index + 1 }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.email }}</td>
            <td>{{ item.phone }}</td>
            <td>{{ displayRole(item.role) }}</td>
            <td width="200px">
              <div class="button-group">
                <v-btn @click="handleDeleteUserClick(item._id)" color="error">
                  Удалить
                </v-btn>
              </div>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>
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

  data() {
    return {
      users: []
    }
  },

  async asyncData({ $axios }) {
    const users = await $axios.$get('/api/v1/user')
    return {
      users
    }
  },

  methods: {
    async handleDeleteUserClick(id) {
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
  padding: 10px 0;
}
</style>
