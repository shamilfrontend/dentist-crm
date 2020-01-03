<template>
  <v-app-bar
    :clipped-left="$vuetify.breakpoint.lgAndUp"
    app
    color="blue darken-3"
    dark
  >
    <v-app-bar-nav-icon @click.stop="handleToggleSidebarClick" />

    <v-toolbar-title style="width: 300px" class="ml-0 pl-4">
      <span class="hidden-sm-and-down">Dentist Stalsk CRM</span>
    </v-toolbar-title>

    <v-text-field
      v-if="false"
      flat
      solo-inverted
      hide-details
      prepend-inner-icon="mdi-magnify"
      label="Поиск..."
      class="hidden-sm-and-down"
    />

    <v-spacer />

    <v-btn @click="handleLogoutClick" icon>
      <v-icon>mdi-logout</v-icon>
    </v-btn>
  </v-app-bar>
</template>

<script>
export default {
  name: 'AdminHeader',

  methods: {
    handleToggleSidebarClick() {
      this.$emit('toggle-sidebar')
    },

    handleLogoutClick() {
      this.$router.push('/login')
    }
  }
}
</script>
