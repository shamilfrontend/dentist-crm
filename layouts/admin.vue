<template>
  <v-app>
    <v-navigation-drawer
      v-model="drawer"
      :clipped="$vuetify.breakpoint.lgAndUp"
      app
    >
      <admin-sidebar />
    </v-navigation-drawer>

    <admin-header @toggle-sidebar="drawer = !drawer" />

    <v-content>
      <nuxt />
    </v-content>

    <notifications group="admin" />
  </v-app>
</template>

<script>
import AdminHeader from '~/components/admin/AdminHeader'
import AdminSidebar from '~/components/admin/AdminSidebar'

export default {
  name: 'AdminLayout',

  components: {
    AdminHeader,
    AdminSidebar
  },

  data: () => ({
    drawer: null
  })
}
</script>
