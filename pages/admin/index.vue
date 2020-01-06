<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Панель управления</h1>

    <v-container fluid>
      <v-row>
        <v-col cols="12">
          <v-card>
            <v-card-title>Количество клиентов</v-card-title>

            <bar-chart :chart-data="customersData.chartData" />
          </v-card>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12">
          <v-card>
            <v-card-title>Доход</v-card-title>

            <bar-chart :chart-data="financeData.chartData" />
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
// mock generation
const getRandomArbitrary = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export default {
  name: 'AdminPage',

  layout: 'admin',

  data: () => ({
    customersData: {
      chartData: {
        labels: [
          'Январь',
          'Февраль',
          'Март',
          'Апрель',
          'Май',
          'Июнь',
          'Июль',
          'Август',
          'Сентябрь',
          'Октябрь',
          'Ноябрь',
          'Декабрь'
        ],
        datasets: [
          {
            backgroundColor: '#1565C0',
            data: [
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100),
              getRandomArbitrary(60, 100)
            ],
            fill: false
          }
        ]
      }
    },

    financeData: {
      chartData: {
        labels: [
          'Январь',
          'Февраль',
          'Март',
          'Апрель',
          'Май',
          'Июнь',
          'Июль',
          'Август',
          'Сентябрь',
          'Октябрь',
          'Ноябрь',
          'Декабрь'
        ],
        datasets: [
          {
            backgroundColor: 'green',
            data: [
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000),
              getRandomArbitrary(300000, 600000)
            ]
          }
        ]
      }
    }
  })
}
</script>
