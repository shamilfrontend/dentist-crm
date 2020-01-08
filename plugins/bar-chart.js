import Vue from 'vue'

import { Bar } from 'vue-chartjs'

Vue.component('bar-chart', {
  extends: Bar,

  props: {
    chartData: {
      type: Object,
      default: () => ({})
    },

    options: {
      type: Object,
      default: () => ({
        legend: {
          display: false
        },
        responsive: true,
        maintainAspectRatio: false
      })
    }
  },

  mounted() {
    this.renderChart(this.chartData, this.options)
  }
})
