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
              <div class="tooths">
                <h4>Верхние зубы</h4>
                <div class="tooths__buttons">
                  <div v-for="(item, index) in tooths.top" :key="index">
                    <v-tooltip v-if="item.active" top>
                      <template v-slot:activator="{ on }">
                        <v-btn v-on="on" color="primary" icon>
                          <v-icon>mdi-tooth</v-icon>
                        </v-btn>
                      </template>
                      <div v-for="(text, i) in item.text" :key="i">
                        {{ text }}
                      </div>
                    </v-tooltip>
                    <v-btn v-else icon>
                      <v-icon>mdi-tooth</v-icon>
                    </v-btn>
                  </div>
                </div>
              </div>
              <div class="tooths">
                <h4>Нижние зубы</h4>
                <div class="tooths__buttons">
                  <div v-for="(item, index) in tooths.bottom" :key="index">
                    <v-tooltip v-if="item.active" top>
                      <template v-slot:activator="{ on }">
                        <v-btn v-on="on" color="primary" icon>
                          <v-icon>mdi-tooth</v-icon>
                        </v-btn>
                      </template>
                      <div v-for="(text, i) in item.text" :key="i">
                        {{ text }}
                      </div>
                    </v-tooltip>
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
              <v-btn color="primary">Добавить</v-btn>
              <ul class="visits">
                <li>Был(а) 11.04.2018</li>
                <li>Был(а) 19.08.2017</li>
              </ul>
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Снимки рентгена</h3>
              <v-file-input multiple label="Добавить снимок" />

              <rentgen-gallery :photos="photos" class="roentgen-photos" />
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
      tooths: {
        top: [
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: true,
            text: [
              'Лечили от кариеса',
              'Лечили от кариеса 2',
              'Лечили от кариеса 3'
            ]
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          }
        ],
        bottom: [
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: true,
            text: [
              'Лечили от кариеса',
              'Лечили от кариеса 2',
              'Лечили от кариеса 3'
            ]
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          },
          {
            active: false,
            text: ''
          }
        ]
      },
      photos: [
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

.tooths {
  margin-bottom: 10px;

  &__buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 5px;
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
