<template>
  <v-app>
    <v-content>
      <v-container class="fill-height" fluid>
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="4">
            <v-tabs slot="extension" class="empty-tabs" centered>
              <v-tab v-for="(tab, index) in tabs" :key="index" :to="tab.link">
                {{ tab.name }}
              </v-tab>
            </v-tabs>
            <nuxt />
          </v-col>
        </v-row>
      </v-container>
    </v-content>
  </v-app>
</template>

<script>
export default {
  name: 'EmptyLayout',

  data() {
    return {
      tabs: [
        {
          link: '/login',
          name: 'Авторизация'
        },
        {
          link: '/register',
          name: 'Регистрация'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.empty-tabs {
  margin-bottom: 20px;
}
</style>
