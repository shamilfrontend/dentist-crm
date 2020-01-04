<template>
  <v-container class="customer-detail" fluid>
    <v-row>
      <v-col cols="12" sm="3">
        <img
          :draggable="false"
          src="/user-avatar.png"
          class="customer-detail__profile"
          alt="profile"
        />
      </v-col>
      <v-col cols="12" sm="9">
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
                <div class="teeth__item">
                  <div v-for="item in teethList" :key="item.id">
                    <span class="teeth__number">{{ item.id }}</span>
                    <v-btn
                      @click="handleTeethBtnClick(item)"
                      :color="item.text ? 'primary' : ''"
                      icon
                    >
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

    <v-dialog v-if="isDialogShown" v-model="isDialogShown" width="420px">
      <v-card>
        <v-card-title class="blue darken-3 title">
          Информация о зубе <strong> № {{ selectedTeeth.id }}</strong>
        </v-card-title>
        <v-container>
          <v-row class="mx-2">
            <v-col cols="12">
              <v-text-field
                :value="selectedTeeth.id"
                :disabled="true"
                type="text"
                label="Номе зуба"
              />
            </v-col>
            <v-col cols="12">
              <v-textarea v-model="selectedTeeth.text" label="Описание" />
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions class="button-group">
          <v-btn @click="isDialogShown = false" color="error">Закрыть</v-btn>
          <v-btn @click="handleApplyClick" color="primary">
            Применить изменения
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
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
      isDialogShown: false,
      selectedTeeth: {},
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

  computed: {
    teethList() {
      return JSON.parse(this.customer.teeth)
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
      try {
        const visit = await this.$axios.$post('/api/v1/visits', {
          customerId: this.customer._id
        })
        console.log('visit', visit)
        this.customer.visits.push(visit)

        // this.$store.commit('setNotify', {
        //   shown: true,
        //   color: 'success',
        //   text: 'Посещение успешно добавлено'
        // })
      } catch (e) {
        this.$store.commit('setNotify', {
          shown: true,
          color: 'error',
          text: 'Ошибка при добавлении посещения'
        })
      }
    },

    handleTeethBtnClick(item) {
      this.selectedTeeth = item
      this.isDialogShown = true
    },

    async handleApplyClick() {
      this.teethList.forEach((item) => {
        if (item.id === this.selectedTeeth.id) {
          item.text = this.selectedTeeth.text
        }
      })

      try {
        await this.$axios.$put(`/api/v1/customer/${this.customer._id}`, {
          imageUrl: '/user-avatar.png',
          name: this.customer.name,
          phone: this.customer.phone,
          teeth: JSON.stringify(this.teethList)
        })
      } catch (e) {}
      this.isDialogShown = false
    }
  }
}
</script>

<style lang="scss" scoped>
.customer-detail {
  &__profile {
    display: block;
    width: 100%;
    height: auto;
    margin: 0 auto;
    border-radius: 50%;
  }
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

  &__item {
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

.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}

.title {
  justify-content: center;
  color: #ffffff;
}

.roentgen-photos {
  margin-top: 15px;
}
</style>
