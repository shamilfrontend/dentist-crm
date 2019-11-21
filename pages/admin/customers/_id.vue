<template>
  <div>
    <v-breadcrumbs :items="items" divider=">" />
    <v-container fluid>
      <v-row>
        <v-col cols="3">
          <img src="./img/profile.svg" class="profile" alt="profile" />
        </v-col>
        <v-col cols="9">
          <v-row class="mb-5">
            <v-col cols="12">
              <h3>Контактная информация</h3>
              <v-simple-table>
                <template v-slot:default>
                  <tr>
                    <th class="text-left">Имя</th>
                    <th class="text-left">Телефон</th>
                  </tr>
                  <tr>
                    <td>Name</td>
                    <td>9 988 888 99 88</td>
                  </tr>
                </template>
              </v-simple-table>
            </v-col>
            <v-col cols="12">
              <div>
                <h2>
                  Какой зуб Вас беспокоит?
                </h2>
              </div>
              <div class="tooth-wrapper">
                <img src="./img/tooth.svg" alt="tooth" />
                <div
                  class="tooth-number disabled"
                  data-next-step="2"
                  data-title="Закрыть"
                >
                  &times;
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'Customer',

  layout: 'admin',

  computed: {
    items() {
      return [
        {
          text: 'Клиенты',
          disabled: false,
          href: '/admin/customers'
        },
        {
          text: this.$route.params.id,
          disabled: true,
          href: ''
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.profile {
  display: block;
  width: 200px;
  margin: 0 auto;
  border-radius: 50%;
}
</style>
