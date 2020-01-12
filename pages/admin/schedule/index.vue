<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Расписание</h1>
        </v-col>
      </v-row>

      <v-row>
        <v-col>
          <v-btn>Добавить запись</v-btn>
        </v-col>
      </v-row>

      <v-row>
        <v-col>
          <pre>{{ currentTopPosition }}</pre>
          <div class="timetable">
            <div
              :style="{ top: currentTopPosition }"
              class="timetable__current-time"
            />

            <div class="timetable__col timetable__col_first">
              <div class="timetable__title">Время</div>
              <div class="hour">
                <div
                  v-for="hour in hoursList"
                  :key="hour.value"
                  :class="{ hour__item_active: hour.value === getCurrentHour }"
                  class="hour__item"
                >
                  <span class="hour__text">{{ hour.label }}</span>
                </div>
              </div>
            </div>

            <div
              v-for="item in workingDaysList"
              :key="item.dayOfWeek"
              :class="{
                timetable__col_active: item.dayOfWeek === getCurrentDayOfWeek
              }"
              class="timetable__col"
            >
              <div class="timetable__title">{{ item.date | date('date') }}</div>
              <div class="clients">
                <div
                  v-for="(client, index) in item.data"
                  :key="index"
                  :style="getClientStyle(client)"
                  :class="{
                    clients__item_pending: client.status === 'pending',
                    clients__item_confirmed: client.status === 'confirmed'
                  }"
                  class="clients__item"
                >
                  <div>{{ client.label }}</div>
                  <div>{{ convertClientDuration(client.duration) }} Минут</div>
                  <div class="clients__start-time">
                    Время начала {{ convertClientTime(client.startTime) }}
                  </div>
                  <div v-if="client.status === 'pending'" class="">
                    <v-btn color="error" small>
                      Отклонить
                    </v-btn>
                    <v-btn color="success" small>
                      Подтвердить
                    </v-btn>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
import { getDay, getHours, getMinutes } from 'date-fns'

const START_DAY_TIME = 8

export default {
  name: 'Schedule',

  layout: 'admin',

  data: () => ({
    hoursList: [
      {
        label: '08:00',
        value: 8
      },
      {
        label: '09:00',
        value: 9
      },
      {
        label: '10:00',
        value: 10
      },
      {
        label: '11:00',
        value: 11
      },
      {
        label: '12:00',
        value: 12
      },
      {
        label: '13:00',
        value: 13
      },
      {
        label: '14:00',
        value: 14
      },
      {
        label: '15:00',
        value: 15
      },
      {
        label: '16:00',
        value: 16
      },
      {
        label: '17:00',
        value: 17
      },
      {
        label: '18:00',
        value: 18
      },
      {
        label: '19:00',
        value: 19
      },
      {
        label: '20:00',
        value: 20
      }
    ],
    workingDaysList: [
      {
        date: '2020-01-13T00:00:00Z',
        dayOfWeek: 1,
        data: [
          {
            label: 'Муса Омаров',
            status: 'pending',
            startTime: 8.0,
            duration: 0.5
          },
          {
            label: 'Имя клиента',
            status: 'confirmed',
            startTime: 9.5,
            duration: 1.25
          },
          {
            label: 'Шамиль Алисултанов',
            status: 'confirmed',
            startTime: 11.0,
            duration: 1
          },
          {
            label: 'Магомед Уллубиев',
            status: 'pending',
            startTime: 12.0,
            duration: 1.5
          },
          {
            label: 'Махмуд Абасов',
            status: 'pending',
            startTime: 13.75,
            duration: 0.5
          }
        ]
      },
      {
        date: '2020-01-14T00:00:00Z',
        dayOfWeek: 2,
        data: []
      },
      {
        date: '2020-01-15T00:00:00Z',
        dayOfWeek: 3,
        data: []
      }
      // {
      //   label: 'Четверг',
      //   dayOfWeek: 4,
      //   data: []
      // },
      // {
      //   label: 'Пятница',
      //   dayOfWeek: 5,
      //   data: []
      // },
      // {
      //   label: 'Суббота',
      //   dayOfWeek: 6,
      //   data: []
      // }
    ],
    currentTopPosition: 0,
    hourHeight: 240,
    interval: null
  }),

  computed: {
    getCurrentDayOfWeek() {
      return getDay(new Date())
    },
    getCurrentHour() {
      return getHours(new Date())
    }
  },

  mounted() {
    this.calcCurrentTime()

    this.interval = () => setInterval(() => this.calcCurrentTime(), 10000)

    this.interval()
  },

  beforeDestroy() {
    clearInterval(this.interval)
  },

  methods: {
    calcCurrentTime() {
      const TITLE_HEIGHT = 32
      const hour = getHours(new Date())
      const minute = getMinutes(new Date())
      const result =
        TITLE_HEIGHT + (hour - START_DAY_TIME) * this.hourHeight + minute * 4
      this.currentTopPosition = `${result}px`
    },
    convertClientDuration(duration) {
      const TIMES = {
        0.5: 30,
        0.75: 45,
        1: 60,
        1.25: 75,
        1.5: 90,
        1.75: 105,
        2: 120
      }
      return TIMES[duration]
    },
    convertClientTime(time) {
      return time
    },
    getClientStyle(client) {
      const topPosition = (client.startTime - START_DAY_TIME) * this.hourHeight

      return {
        height: `${client.duration * this.hourHeight}px`,
        top: `${topPosition}px`
      }
    }
  }
}
</script>

<style lang="scss" scoped>
$blue-color: #1565c0;

.timetable {
  position: relative;
  display: grid;
  grid-template-columns: 110px 1fr 1fr 1fr;
  overflow: hidden;
  font-size: 14px;
  border-right: 1px solid rgba(0, 0, 0, 0.5);
  border-bottom: 1px solid rgba(0, 0, 0, 0.5);

  &__current-time {
    position: absolute;
    z-index: 2;
    left: 110px;
    right: 0;
    height: 1px;
    background-color: #f00;
  }

  &__col {
    border-right: 1px solid $blue-color;

    &_first {
      text-align: center;
    }

    &_active {
      background-color: #eeeeee;

      .timetable__title {
        background-color: $blue-color;
        color: #fff;
      }

      .clients__item {
        border-color: #fff;
      }
    }

    &:last-child {
      border-right: none;
    }
  }

  &__title {
    padding: 10px;
    font-weight: 600;
    line-height: 14px;
    background-color: #34495e;
    color: #fff;
    text-transform: uppercase;
    text-align: center;
  }
}

.hour {
  background-color: rgba(52, 73, 94, 0.9);
  color: #fff;

  &__item {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 240px;
    border-bottom: 1px solid #eee;

    &_active {
      background-color: $blue-color;
      color: #fff;
    }

    &:last-child {
      border: none;
    }
  }

  &__text {
    display: block;
    font-weight: 600;
    line-height: 30px;
    letter-spacing: 2px;
  }
}

.clients {
  position: relative;
  height: 100%;

  &__item {
    position: absolute;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    padding: 5px 20px;
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.5px;
    border-bottom: 1px solid #eee;
    color: #ffffff;

    &:last-child {
      border: none;
    }

    &_pending {
      background-color: #7f7f7f;
    }

    &_confirmed {
      background-color: green;
    }
  }

  &__start-time {
    margin-bottom: 5px;
  }
}
</style>
