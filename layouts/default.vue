<template>
  <v-app>
    <app-sidebar />
    <v-content>
      <div class="page-content">
        <nuxt />
      </div>
      <div class="footer-wrapper">
        <app-footer />
      </div>
    </v-content>
  </v-app>
</template>

<script>
import AppSidebar from '@/components/main/AppSidebar'
import AppFooter from '@/components/main/AppFooter'

export default {
  name: 'DefaultLayout',

  components: {
    AppSidebar,
    AppFooter
  }
}
</script>

<style lang="scss" scoped>
$margin-left: 300px;

.page-content {
  min-height: calc(100% - 189px);
  margin-left: $margin-left;
  padding: 10px 20px;
  background-color: #fff;
  color: #000;
}

.footer-wrapper {
  margin-left: $margin-left;
  padding-left: 20px;
  padding-right: 20px;
}
</style>
