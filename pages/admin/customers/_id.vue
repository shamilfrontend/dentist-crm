<template>
  <v-container class="customer-detail" fluid>
    <v-row>
      <v-col>
        <nuxt-link to="/admin/customers">Клиенты</nuxt-link>
        <span>/ {{ customer.name }}</span>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" sm="3">
        <customer-profile :customer="customer" />
      </v-col>

      <v-col cols="12" sm="9">
        <v-row class="mb-5">
          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Основная информация</h3>

              <main-info :customer="customer" />
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Информация по зубам</h3>

              <teeth-info :customer="customer" />
            </div>
          </v-col>

          <!--v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">История посещений</h3>

              <visit-history
                :customer="customer"
                @after-add-visit="handleVisitAdd"
              />
            </div>
          </v-col-->

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Снимки рентгена</h3>

              <x-ray-images
                :customer="customer"
                @after-add-images="handleImagesAdd"
                class="mt-5"
              />
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import CustomerProfile from './components/CustomerProfile'
import MainInfo from './components/MainInfo'
import TeethInfo from './components/TeethInfo'
// import VisitHistory from './components/VisitHistory'
import XRayImages from './components/XRayImages'

export default {
  name: 'Customer',

  components: {
    CustomerProfile,
    MainInfo,
    TeethInfo,
    // VisitHistory,
    XRayImages
  },

  layout: 'admin',

  data: () => ({
    avatar: ''
  }),

  async asyncData({ $axios, params }) {
    const customer = await $axios.$get(`/api/v1/customer/${params.id}`)
    return {
      customer
    }
  },

  methods: {
    handleVisitAdd(visit) {
      this.customer.visits.push(visit)
    },

    handleImagesAdd(item) {
      this.customer.xRayImages.push(item)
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
</style>
