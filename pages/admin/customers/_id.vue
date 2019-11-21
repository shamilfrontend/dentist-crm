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
              <h3 class="section-title">Контактная информация</h3>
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
              <h3 class="section-title">Снимки рентгена</h3>
              <ul class="roentgen-photos">
                <li class="roentgen-photo">
                  <img src="./img/roentgen/1.jpg" alt="roentgen" />
                </li>
                <li class="roentgen-photo">
                  <img src="./img/roentgen/2.jpg" alt="roentgen" />
                </li>
                <li class="roentgen-photo">
                  <img src="./img/roentgen/3.jpg" alt="roentgen" />
                </li>
                <li class="roentgen-photo">
                  <img src="./img/roentgen/4.jpg" alt="roentgen" />
                </li>
                <li class="roentgen-photo">
                  <img src="./img/roentgen/5.jpg" alt="roentgen" />
                </li>
                <li class="roentgen-photo">
                  <img src="./img/roentgen/6.jpg" alt="roentgen" />
                </li>
              </ul>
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

.section-title {
  margin-bottom: 15px;
  font-size: 22px;
}

.roentgen-photos {
  columns: 3;
  column-gap: 20px;
  padding-left: 0;
}

.roentgen-photo {
  list-style: none;
  margin-bottom: 10px;
}
</style>
