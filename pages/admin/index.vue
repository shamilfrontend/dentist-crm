<template>
  <div class="admin-page">
    <h1>Расписание</h1>

    <v-row>
      <v-col sm="12" lg="3" class="mb-4">
        <v-select v-model="type" :items="typeOptions" label="Type"></v-select>
        <v-menu
          ref="startMenu"
          v-model="startMenu"
          :close-on-content-click="false"
          :nudge-right="40"
          :return-value.sync="start"
          transition="scale-transition"
          min-width="290px"
          offset-y
          full-width
        >
          <template v-slot:activator="{ on }">
            <v-text-field
              v-model="start"
              v-on="on"
              label="Start Date"
              readonly
            />
          </template>
          <v-date-picker v-model="start" no-title scrollable>
            <v-spacer />
            <v-btn @click="startMenu = false" text color="primary">
              Cancel
            </v-btn>
            <v-btn @click="$refs.startMenu.save(start)" text color="primary">
              OK
            </v-btn>
          </v-date-picker>
        </v-menu>
        <v-menu
          ref="endMenu"
          v-if="hasEnd"
          v-model="endMenu"
          :close-on-content-click="false"
          :nudge-right="40"
          :return-value.sync="end"
          transition="scale-transition"
          min-width="290px"
          offset-y
          full-width
        >
          <template v-slot:activator="{ on }">
            <v-text-field
              v-model="end"
              v-on="on"
              label="End Date"
              prepend-icon="event"
              readonly
            />
          </template>
          <v-date-picker v-model="end" no-title scrollable>
            <v-spacer />
            <v-btn @click="endMenu = false" text color="primary">
              Cancel
            </v-btn>
            <v-btn @click="$refs.endMenu.save(end)" text color="primary">
              OK
            </v-btn>
          </v-date-picker>
        </v-menu>
        <v-menu
          ref="nowMenu"
          v-model="nowMenu"
          :close-on-content-click="false"
          :nudge-right="40"
          :return-value.sync="now"
          transition="scale-transition"
          min-width="290px"
          offset-y
          full-width
        >
          <template v-slot:activator="{ on }">
            <v-text-field v-model="now" v-on="on" label="Today" readonly />
          </template>
          <v-date-picker v-model="now" no-title scrollable>
            <v-spacer />
            <v-btn @click="nowMenu = false" text color="primary">
              Cancel
            </v-btn>
            <v-btn @click="$refs.nowMenu.save(now)" text color="primary">
              OK
            </v-btn>
          </v-date-picker>
        </v-menu>
        <v-select
          v-model="weekdays"
          :items="weekdaysOptions"
          label="Weekdays"
        />
        <v-text-field
          v-if="type === 'custom-weekly'"
          v-model="minWeeks"
          label="Minimum Weeks"
          type="number"
        />
        <v-select
          v-if="hasIntervals"
          v-model="intervals"
          :items="intervalsOptions"
          label="Intervals"
        />
        <v-select
          v-if="type === 'custom-daily'"
          v-model="maxDays"
          :items="maxDaysOptions"
          label="# of Days"
        />
        <v-select
          v-if="hasIntervals"
          v-model="styleInterval"
          :items="styleIntervalOptions"
          label="Styling"
        />
      </v-col>
      <v-col sm="12" lg="9" class="pl-4">
        <v-sheet>
          <v-btn
            @click="$refs.calendar.prev()"
            fab
            outlined
            small
            color="primary"
          >
            <v-icon dark>mdi-chevron-left</v-icon>
          </v-btn>
          <v-btn
            @click="$refs.calendar.next()"
            fab
            outlined
            small
            color="primary"
          >
            <v-icon dark>mdi-chevron-right</v-icon>
          </v-btn>
          <v-calendar
            ref="calendar"
            v-model="start"
            :type="type"
            :start="start"
            :end="end"
            :min-weeks="minWeeks"
            :max-days="maxDays"
            :now="now"
            :weekdays="weekdays"
            :first-interval="intervals.first"
            :interval-minutes="intervals.minutes"
            :interval-count="intervals.count"
            :interval-height="intervals.height"
            :interval-style="intervalStyle"
            :show-interval-label="showIntervalLabel"
            :short-months="true"
            :short-weekdays="true"
            color="primary"
          >
            <template v-slot:day="day">
              <v-sheet
                v-if="day.day % 3 === 0"
                :color="color"
                class="white--text pa-1"
              >
                day slot {{ day.date }}
              </v-sheet>
            </template>
            <template v-slot:header="day">
              <div v-if="day.weekday % 2" class="day-header">
                day-header slot {{ day.date }}
              </div>
            </template>
            <template v-slot:day-body="day">
              <div v-if="day.weekday % 3 === 2" class="day-body">
                day-body slot {{ day.date }}
              </div>
            </template>
          </v-calendar>
        </v-sheet>
      </v-col>
    </v-row>
  </div>
</template>

<script>
const weekdaysDefault = [0, 1, 2, 3, 4, 5, 6]

const intervalsDefault = {
  first: 0,
  minutes: 60,
  count: 24,
  height: 40
}

const stylings = {
  default(interval) {
    return undefined
  },
  workday(interval) {
    const inactive =
      interval.weekday === 0 ||
      interval.weekday === 6 ||
      interval.hour < 9 ||
      interval.hour >= 17
    const startOfHour = interval.minute === 0
    const dark = this.dark
    const mid = dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'

    return {
      backgroundColor: inactive
        ? dark
          ? 'rgba(0,0,0,0.4)'
          : 'rgba(0,0,0,0.05)'
        : undefined,
      borderTop: startOfHour ? undefined : '1px dashed ' + mid
    }
  },
  past(interval) {
    return {
      backgroundColor: interval.past
        ? this.dark
          ? 'rgba(0,0,0,0.4)'
          : 'rgba(0,0,0,0.05)'
        : undefined
    }
  }
}

export default {
  name: 'AdminPage',

  layout: 'admin',

  data() {
    return {
      startMenu: false,
      start: '2019-01-12',
      endMenu: false,
      end: '2019-01-27',
      nowMenu: false,
      minWeeks: 1,
      now: null,
      type: 'month',
      typeOptions: [
        { text: 'Day', value: 'day' },
        { text: '4 Day', value: '4day' },
        { text: 'Week', value: 'week' },
        { text: 'Month', value: 'month' },
        { text: 'Custom Daily', value: 'custom-daily' },
        { text: 'Custom Weekly', value: 'custom-weekly' }
      ],
      weekdays: weekdaysDefault,
      weekdaysOptions: [
        { text: 'Sunday - Saturday', value: weekdaysDefault },
        { text: 'Mon, Wed, Fri', value: [1, 3, 5] },
        { text: 'Mon - Fri', value: [1, 2, 3, 4, 5] },
        { text: 'Mon - Sun', value: [1, 2, 3, 4, 5, 6, 0] }
      ],
      intervals: intervalsDefault,
      intervalsOptions: [
        { text: 'Default', value: intervalsDefault },
        {
          text: 'Workday',
          value: { first: 16, minutes: 30, count: 20, height: 40 }
        }
      ],
      maxDays: 7,
      maxDaysOptions: [
        { text: '7 days', value: 7 },
        { text: '5 days', value: 5 },
        { text: '4 days', value: 4 },
        { text: '3 days', value: 3 }
      ],
      styleInterval: 'default',
      styleIntervalOptions: [
        { text: 'Default', value: 'default' },
        { text: 'Workday', value: 'workday' },
        { text: 'Past', value: 'past' }
      ]
    }
  },

  computed: {
    intervalStyle() {
      return stylings[this.styleInterval].bind(this)
    },
    hasIntervals() {
      return (
        this.type in
        {
          week: 1,
          day: 1,
          '4day': 1,
          'custom-daily': 1
        }
      )
    },
    hasEnd() {
      return (
        this.type in
        {
          'custom-weekly': 1,
          'custom-daily': 1
        }
      )
    }
  },

  methods: {
    showIntervalLabel(interval) {
      return interval.minute === 0
    }
  }
}
</script>

<style lang="scss" scoped>
.admin-page {
  padding: 10px 15px;

  h1 {
    margin-top: 0;
    margin-bottom: 20px;
  }
}
</style>
