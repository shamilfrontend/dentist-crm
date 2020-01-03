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

    <v-snackbar
      v-model="notify.shown"
      :timeout="3000"
      :color="notify.color"
      :top="true"
      :right="true"
    >
      {{ notify.text }}
    </v-snackbar>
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
  }),

  computed: {
    notify() {
      return {
        shown: true,
        color: 'success',
        text: 'Yes!'
      }
    }
  },

  watch: {}
}
</script>
