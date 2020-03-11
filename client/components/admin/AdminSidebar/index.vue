<template>
  <ul class="side-menu">
    <li v-for="item in items" :key="item.text" class="side-menu__item">
      <nuxt-link :to="item.link" class="side-menu__link">
        <v-icon>{{ item.icon }}</v-icon>
        <span class="side-menu__text">{{ item.text }}</span>
      </nuxt-link>
    </li>
  </ul>
</template>

<script>
export default {
  name: 'AdminSidebar',

  data: () => ({
    items: [
      {
        icon: 'mdi-view-dashboard',
        text: 'Панель управления',
        link: '/admin'
      },
      {
        icon: 'mdi-timer',
        text: 'Расписание',
        link: '/admin/schedule'
      },
      {
        icon: 'mdi-contacts',
        text: 'Клиенты',
        link: '/admin/customers'
      },
      {
        icon: 'mdi-account',
        text: 'Сотрудники',
        link: '/admin/users'
      },
      {
        icon: 'mdi-google-analytics',
        text: 'Статистика',
        link: '/admin/stats'
      },
      {
        icon: 'mdi-square-inc-cash',
        text: 'Услуги и цены',
        link: '/admin/services'
      },
      {
        icon: 'mdi-message',
        text: 'Отзывы',
        link: '/admin/reviews'
      }
      // { icon: 'mdi-square-inc-cash', text: 'Финансы', link: '/admin/finance' },
      // { icon: 'mdi-blogger', text: 'Блог', link: '/admin/blog' },
      // { icon: 'mdi-settings', text: 'Настройки', link: '/admin/settings' }
    ]
  })
}
</script>

<style lang="scss" scoped>
.side-menu {
  list-style-type: none;
  margin-top: 0;
  margin-bottom: 0;
  padding-left: 0;

  &__link {
    display: flex;
    align-items: center;
    padding: 0 16px;
    font-size: 16px;
    line-height: 48px;
    color: rgba(0, 0, 0, 0.87);

    &.nuxt-link-exact-active {
      background-color: #eeeeee;
    }
  }

  &__text {
    margin-left: 20px;
  }
}
</style>
