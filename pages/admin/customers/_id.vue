<template>
  <v-container class="customer-detail" fluid>
    <v-row>
      <v-col cols="3">
        <img
          :draggable="false"
          src="/user-avatar.png"
          class="profile"
          alt="profile"
        />
      </v-col>
      <v-col cols="9">
        <v-row class="mb-5">
          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Контактная информация</h3>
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
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Информация по зубам</h3>
              <div class="teeth">
                <div class="teeth__buttons">
                  <div v-for="item in customer.teeth" :key="item.id">
                    <span class="teeth__number">{{ item.id }}</span>
                    <v-btn v-if="item.active" color="primary" icon>
                      <v-icon>mdi-tooth</v-icon>
                    </v-btn>
                    <v-btn v-else icon>
                      <v-icon>mdi-tooth</v-icon>
                    </v-btn>
                  </div>
                </div>
              </div>
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">История посещений</h3>
              <v-btn @click="handleVisitHistoryAdd" color="primary">
                Добавить
              </v-btn>
              <ul class="visits">
                <li v-for="(item, index) in customer.visits" :key="index">
                  Был(а) <strong>{{ item.date | date('date') }}</strong>
                </li>
              </ul>
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Снимки рентгена</h3>
              <v-row>
                <v-col>
                  <v-file-input multiple label="Добавить снимок" />
                </v-col>
                <v-col cols="3">
                  <v-btn color="primary">Добавить</v-btn>
                </v-col>
              </v-row>

              <rentgen-gallery
                :photos="customer.rentgenImages"
                class="roentgen-photos"
              />
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import RentgenGallery from './components/RentgenGallery'

export default {
  name: 'Customer',

  components: {
    RentgenGallery
  },

  layout: 'admin',

  data() {
    return {
      date: new Date().toISOString().substr(0, 10),
      rentgenImages: [
        {
          url: '/rentgen/1.jpg'
        },
        {
          url: '/rentgen/2.jpg'
        },
        {
          url: '/rentgen/3.jpg'
        },
        {
          url: '/rentgen/4.jpg'
        },
        {
          url: '/rentgen/5.jpg'
        },
        {
          url: '/rentgen/6.jpg'
        }
      ]
    }
  },

  async asyncData({ $axios, params }) {
    const customer = await $axios.$get(`/api/v1/customer/${params.id}`)
    return {
      customer
    }
  },

  methods: {
    async handleVisitHistoryAdd() {
      await this.$axios.$post('/api/v1/visits', {
        customerId: this.customer._id
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.profile {
  display: block;
  width: 100%;
  height: auto;
  margin: 0 auto;
  border-radius: 50%;
}

.customer-block {
  padding: 10px 15px;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.4);

  &__title {
    margin-bottom: 10px;
    font-size: 22px;
  }
}

.teeth {
  margin-bottom: 10px;

  &__buttons {
    display: grid;
    grid-template-columns: repeat(16, 1fr);
    grid-row-gap: 10px;
    margin-top: 5px;
    text-align: center;
  }

  &__number {
    display: block;
    text-align: center;
  }

  &__button {
    &_active {
      .mdi-tooth::before {
        color: #1976d2;
      }
    }
  }

  &:last-of-type {
    margin-bottom: 0;
  }
}

.visits {
  margin-top: 15px;

  li {
    margin-bottom: 10px;

    &:last-of-type {
      margin-bottom: 0;
    }
  }
}

.roentgen-photos {
  margin-top: 15px;
}
</style>
