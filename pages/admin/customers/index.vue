<template>
  <div class="customers">
    <h1>Клиенты</h1>

    <v-simple-table class="mb-5">
      <template v-slot:default>
        <thead>
          <tr>
            <th class="text-left">ID</th>
            <th class="text-left">Фотография</th>
            <th class="text-left">Имя</th>
            <th class="text-left">Телефон</th>
            <th class="text-left">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in desserts" :key="index">
            <td width="100px">{{ index + 1 }}</td>
            <td width="150px">
              <img :src="item.image" :alt="item.name" />
            </td>
            <td>
              <nuxt-link :to="`/admin/customers/${index + 1}`">
                {{ item.name }}
              </nuxt-link>
            </td>
            <td>{{ item.phone }}</td>
            <td width="200px">
              <v-btn
                @click="handleOpenClientClick(index + 1)"
                color="primary"
                class="mb-2"
              >
                Открыть
              </v-btn>
              <v-btn @click="handleDeleteClientClick" color="error">
                Удалить
              </v-btn>
            </td>
          </tr>
        </tbody>
      </template>
    </v-simple-table>

    <div class="text-center">
      <v-pagination v-model="page" :length="15" :total-visible="7" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Customers',

  layout: 'admin',

  data() {
    return {
      desserts: [
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Frozen Yogurt',
          phone: '8928-312-46-89'
        },
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Ice cream sandwich',
          phone: '8928-312-46-89'
        },
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Eclair',
          phone: '8928-312-46-89'
        },
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Cupcake',
          phone: '8928-312-46-89'
        },
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Gingerbread',
          phone: '8928-312-46-89'
        },
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Jelly bean',
          phone: '8928-312-46-89'
        },
        {
          image: 'https://cdn.vuetifyjs.com/images/lists/1.jpg',
          name: 'Lollipop',
          phone: '8928-312-46-89'
        }
      ],
      page: 1
    }
  },

  methods: {
    handleOpenClientClick(id) {
      this.$router.push(`/admin/customers/${id}`)
    },
    handleDeleteClientClick() {
      console.log(234)
    }
  }
}
</script>

<style scoped>
.customers {
  padding: 5px 20px 20px;
}
</style>
