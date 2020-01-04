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
              <h3 class="customer-block__title">Основная информация</h3>
              <main-info :name="customer.name" :phone="customer.phone" />
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Информация по зубам</h3>

              <teeth-info
                :teeth-list="teethList"
                :customer-id="customer._id"
                :customer-name="customer.name"
                :customer-phone="customer.phone"
              />
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">История посещений</h3>

              <visit-history
                :customer-id="customer._id"
                :visits="customer.visits"
                @after-add-visit="handleVisitAdd"
              />
            </div>
          </v-col>

          <v-col cols="12">
            <div class="customer-block">
              <h3 class="customer-block__title">Снимки рентгена</h3>

              <x-ray-pictures :photos="customer.xRayImages" class="mt-5" />
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import MainInfo from './components/MainInfo'
import TeethInfo from './components/TeethInfo'
import VisitHistory from './components/VisitHistory'
import XRayPictures from './components/XRayPictures'

export default {
  name: 'Customer',

  components: {
    MainInfo,
    TeethInfo,
    VisitHistory,
    XRayPictures
  },

  layout: 'admin',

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
    handleVisitAdd(visit) {
      this.customer.visits.push(visit)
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
</style>
