import Vue from 'vue'

// filters
import dateFilter from '~/common/filters/date.filter'

// use
Vue.filter('date', dateFilter)
