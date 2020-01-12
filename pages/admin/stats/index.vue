<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Статистика</h1>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12">
          <div class="card">
            <div class="card__header">
              <h2 class="card__title">Количество клиентов</h2>
              <div class="card__select">
                <v-select
                  v-model="selectedCustomerType"
                  :items="typesList"
                  item-text="label"
                  item-value="value"
                  label="Выберите тип"
                />
              </div>
            </div>

            <bar-chart
              :chart-data="customer[selectedCustomerType].chartData"
              :options="customer[selectedCustomerType].options"
            />
          </div>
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

const BACKGROUND_COLOR = '#1565C0'
const CHART_OPTIONS = {
  legend: {
    display: false
  },
  responsive: true,
  maintainAspectRatio: false
}

export default {
  name: 'StatsPage',

  layout: 'admin',

  data: () => ({
    selectedCustomerType: 'day',

    typesList: [
      {
        label: 'Сегодня',
        value: 'day'
      },
      {
        label: 'Вчера',
        value: 'yesterday'
      },
      {
        label: 'Текущая неделя',
        value: 'week'
      },
      {
        label: 'Последние 7 дней',
        value: 'days7'
      },
      {
        label: 'Текущий месяц',
        value: 'month'
      },
      {
        label: 'Последние 30 дней',
        value: 'days30'
      },
      {
        label: 'Текущий дод',
        value: 'year'
      }
    ],

    customer: {
      day: {
        chartData: {
          labels: ['Сегодня'],
          datasets: [
            {
              backgroundColor: BACKGROUND_COLOR,
              data: [getRandomArbitrary(1, 50)]
            }
          ]
        },
        options: CHART_OPTIONS
      },
      yesterday: {
        chartData: {
          labels: ['05.01.2020'],
          datasets: [
            {
              backgroundColor: BACKGROUND_COLOR,
              data: [getRandomArbitrary(1, 50)]
            }
          ]
        },
        options: CHART_OPTIONS
      },
      week: {
        chartData: {
          labels: [
            'День 1',
            'День 2',
            'День 3',
            'День 4',
            'День 5',
            'День 6',
            'День 7'
          ],
          datasets: [
            {
              backgroundColor: BACKGROUND_COLOR,
              data: [
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000)
              ]
            }
          ]
        },
        options: CHART_OPTIONS
      },
      days7: {
        chartData: {
          labels: [
            'День 1',
            'День 2',
            'День 3',
            'День 4',
            'День 5',
            'День 6',
            'День 7'
          ],
          datasets: [
            {
              backgroundColor: BACKGROUND_COLOR,
              data: [
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000)
              ]
            }
          ]
        },
        options: CHART_OPTIONS
      },
      month: {
        chartData: {
          labels: [
            'День 1',
            'День 2',
            'День 3',
            'День 4',
            'День 5',
            'День 6',
            'День 7',
            'День 8',
            'День 9',
            'День 10',
            'День 11',
            'День 12',
            'День 13',
            'День 14',
            'День 15',
            'День 16',
            'День 17',
            'День 18',
            'День 19',
            'День 20',
            'День 21',
            'День 22',
            'День 23',
            'День 24',
            'День 25',
            'День 26',
            'День 27',
            'День 28',
            'День 29',
            'День 30'
          ],
          datasets: [
            {
              backgroundColor: BACKGROUND_COLOR,
              data: [
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000)
              ]
            }
          ]
        },
        options: CHART_OPTIONS
      },
      days30: {
        chartData: {
          labels: [
            'День 1',
            'День 2',
            'День 3',
            'День 4',
            'День 5',
            'День 6',
            'День 7',
            'День 8',
            'День 9',
            'День 10',
            'День 11',
            'День 12',
            'День 13',
            'День 14',
            'День 15',
            'День 16',
            'День 17',
            'День 18',
            'День 19',
            'День 20',
            'День 21',
            'День 22',
            'День 23',
            'День 24',
            'День 25',
            'День 26',
            'День 27',
            'День 28',
            'День 29',
            'День 30'
          ],
          datasets: [
            {
              backgroundColor: BACKGROUND_COLOR,
              data: [
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000)
              ]
            }
          ]
        },
        options: CHART_OPTIONS
      },
      year: {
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
              backgroundColor: BACKGROUND_COLOR,
              data: [
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000),
                getRandomArbitrary(600, 1000)
              ]
            }
          ]
        },
        options: CHART_OPTIONS
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.card {
  border-radius: 4px;
  background-color: #fff;
  box-shadow: 0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14),
    0 1px 5px 0 rgba(0, 0, 0, 0.12);

  &__header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
  }

  &__title {
    margin-top: 0;
    margin-bottom: 0;
    font-size: 26px;
  }

  &__select {
    width: 320px;
  }
}
</style>
