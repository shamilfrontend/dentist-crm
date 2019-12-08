<template>
  <v-app>
    <app-sidebar />
    <v-content>
      <div class="page-content">
        <nuxt />
      </div>
    </v-content>
  </v-app>
</template>

<script>
import AppSidebar from '@/components/main/AppSidebar'

export default {
  name: 'DefaultLayout',

  components: {
    AppSidebar
  }
}
</script>

<style lang="scss" scoped>
.page-content {
  min-height: 100%;
  margin-left: 300px;
  padding: 10px;
  background-color: #fff;
  color: #000;
}
</style>
