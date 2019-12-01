<template>
  <v-app id="inspire">
    <!-- боковое меню -->
    <v-navigation-drawer
      v-model="drawer"
      :clipped="$vuetify.breakpoint.lgAndUp"
      app
    >
      <v-list>
        <v-list-item
          v-for="item in items"
          :key="item.text"
          :to="item.link"
          exact
        >
          <v-list-item-action>
            <v-icon>mdi-money</v-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title>
              {{ item.text }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- админ хедер   -->
    <v-app-bar
      :clipped-left="$vuetify.breakpoint.lgAndUp"
      app
      color="blue darken-3"
      dark
    >
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-toolbar-title style="width: 300px" class="ml-0 pl-4">
        <span class="hidden-sm-and-down">Dentist Stalsk CRM</span>
      </v-toolbar-title>
      <v-text-field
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

    <v-content>
      <nuxt />
    </v-content>
  </v-app>
</template>

<script>
export default {
  name: 'AdminLayout',

  data: () => ({
    drawer: null,
    items: [
      { icon: 'mdi-contacts', text: 'Панель управления', link: '/admin' },
      { icon: 'mdi-history', text: 'Расписание', link: '/admin/schedule' },
      { icon: 'mdi-content-copy', text: 'Клиенты', link: '/admin/customers' },
      { icon: 'mdi-help-circle', text: 'Сотрудники', link: '/admin/staff' },
      { icon: 'mdi-attach_money', text: 'Финансы', link: '/admin/finance' },
      { icon: 'mdi-message', text: 'Блог', link: '/admin/blog' },
      { icon: 'mdi-message', text: 'Отзывы', link: '/admin/reviews' },
      { icon: 'mdi-settings', text: 'Настройки', link: '/admin/settings' }
    ]
  }),

  methods: {
    handleLogoutClick() {
      this.$router.push('/login')
    }
  }
}
</script>
