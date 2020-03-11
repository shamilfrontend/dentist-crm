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

  watch: {
    chartData: {
      deep: true,
      handler() {
        this.renderChart(this.chartData, this.options)
      }
    },
    options: {
      deep: true,
      handler() {
        this.renderChart(this.chartData, this.options)
      }
    }
  },

  mounted() {
    this.renderChart(this.chartData, this.options)
  }
})
