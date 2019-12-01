<template>
  <div>
    <v-breadcrumbs :items="items" divider=">" />
    <v-container fluid>
      <v-row>
        <v-col cols="3">
          <img :src="customer.imageUrl" class="profile" alt="profile" />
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
                    <td>{{ customer.name }}</td>
                    <td>{{ customer.phone }}</td>
                  </tr>
                </template>
              </v-simple-table>
            </v-col>
            <v-col cols="12">
              <h3 class="section-title">Зубы</h3>
              <button>1</button>
              <button>2</button>
              <button>3</button>
              <button>4</button>
              <button>5</button>
              <button>6</button>
              <button>7</button>
              <button>8</button>
              <button>9</button>
              <button>10</button>
              <button>11</button>
              <button>12</button>
              <button>13</button>
              <button>14</button>
              <button>15</button>
              <button>16</button>
            </v-col>
            <v-col cols="12">
              <h3 class="section-title">История посещений</h3>
            </v-col>
            <v-col cols="12">
              <h3 class="section-title">Снимки рентгена</h3>
              <ul class="roentgen-photos">
                <li v-for="image in 6" :key="image" class="roentgen-photo">
                  <img
                    :src="require(`./img/roentgen/${image}.jpg`)"
                    alt="roentgen"
                  />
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
  },

  async asyncData({ $axios, params }) {
    const customer = await $axios.$get(`/api/v1/customer/${params.id}`)
    return {
      customer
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
