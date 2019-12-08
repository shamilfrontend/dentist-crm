<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Сотрудники</h1>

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
          <tr v-for="(item, index) in staffs" :key="index">
            <td width="100px">{{ index + 1 }}</td>
            <td width="150px">
              <img :src="item.imageUrl" :alt="item.name" />
            </td>
            <td>
              <nuxt-link :to="`/admin/staff/${item._id}`">
                {{ item.name }}
              </nuxt-link>
            </td>
            <td>{{ item.phone }}</td>
            <td width="200px">
              <v-btn
                @click="handleOpenStaffClick(item._id)"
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

        <div class="text-center">
          <v-pagination
            v-model="page"
            :length="staffs.length / visible"
            :total-visible="visible"
          />
        </div>

        <v-snackbar
          v-model="snackbar"
          :timeout="3000"
          :top="true"
          :right="true"
        >
          {{ notifyText }}
        </v-snackbar>
      </template>
    </v-simple-table>

    <add-staff />
  </div>
</template>

<script>
import AddStaff from '@/components/admin/AddStaff'

export default {
  name: 'Staff',

  layout: 'admin',

  components: {
    AddStaff
  },

  data() {
    return {
      page: 1,
      visible: 7,
      snackbar: false,
      notifyText: '',
      color: '',
      timeout: 30000,
      staffs: [
        {
          _id: 1,
          name: 'Phakhrudin',
          phone: '89883332211',
          imageUrl: 'https://trinixy.ru/pics5/20180508/uncommon_01.jpg'
        }
      ]
    }
  },

  // async asyncData({ $axios }) {
  //   const staff = await $axios.$get('/api/v1/staff')
  //   return {
  //     staff
  //   }
  // },

  methods: {
    handleOpenStaffClick(id) {
      this.$router.push(`/admin/staff/${id}`)
    },
    async handleDeleteClientClick(id) {
      const { message } = await this.$axios.$delete(`/api/v1/staff/${id}`)
      this.staff = this.staff.filter((staff) => staff._id !== id)
      this.notifyText = message
      this.snackbar = true
    },
    handleAfterAddCustomer(newStaff) {
      this.staff.push(newStaff)
    }
  }
}
</script>

<style scoped lang="scss"></style>
