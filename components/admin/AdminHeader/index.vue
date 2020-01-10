<template>
  <v-app-bar
    :clipped-left="$vuetify.breakpoint.lgAndUp"
    app
    color="blue darken-3 admin-header"
    dark
  >
    <v-app-bar-nav-icon @click.stop="handleToggleSidebarClick" />

    <v-toolbar-title class="ml-0 pl-4 admin-logo">
      <img
        src="~/assets/images/logo-tooth.svg"
        class="admin-logo__img"
        alt="logo"
      />
      <span class="admin-logo__name">Dentist Stalsk CRM</span>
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

    <nuxt-link to="/" target="_blank" class="mr-5">
      <v-btn light>
        Открыть сайт
      </v-btn>
    </nuxt-link>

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

<style lang="scss" scoped>
.admin-header {
  color: #ffffff;

  a {
    color: inherit;
  }
}

.admin-logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: #ffffff;

  &__img {
    width: 30px;
  }

  &__name {
    margin-left: 10px;
    font-weight: 700;
    font-size: 20px;
    text-transform: uppercase;
  }
}
</style>
