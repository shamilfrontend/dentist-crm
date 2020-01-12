<template>
  <aside class="sidebar">
    <nuxt-link to="/" class="logo">
      <img src="~/assets/images/logo-tooth.svg" class="logo__img" alt="logo" />
      <span class="logo__name">dentist-stalsk</span>
    </nuxt-link>

    <ul class="sidebar-menu">
      <li v-for="(item, index) in menuList" :key="index" class="sidebar-item">
        <nuxt-link :to="item.link" class="sidebar-link">
          {{ item.text }}
        </nuxt-link>
      </li>
    </ul>

    <div class="record">
      <v-btn @click.prevent="dialog = true">
        Записаться на приём
      </v-btn>
    </div>

    <div class="phone">
      <a href="tel:+79880009988" class="sidebar-info-tel">+7 (988) 000-99-88</a>
    </div>

    <div class="copyright">
      <p>
        2019—{{ new Date().getFullYear() }} &copy; Дантист Стальск <br />
        Стоматологическая клиника
      </p>
    </div>

    <v-dialog v-model="dialog" persistent max-width="600px">
      <v-card>
        <v-card-title>
          <span class="headline">Записаться на приём</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field label="Ваше имя" required />
              </v-col>
              <v-col cols="12">
                <v-text-field label="Телефон" type="phone" required />
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions class="button-group">
          <v-btn @click="dialog = false" color="error">Отмена</v-btn>
          <v-btn @click="dialog = false" color="primary">Записаться</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </aside>
</template>

<script>
export default {
  name: 'AppSidebar',

  data: () => ({
    dialog: false,

    menuList: [
      {
        text: 'О стоматологии',
        link: '/about'
      },
      {
        text: 'Услуги и цены',
        link: '/services'
      },
      {
        text: 'Отзывы',
        link: '/reviews'
      },
      {
        text: 'Вопрос - ответ',
        link: '/faq'
      },
      {
        text: 'Блог',
        link: '/blog'
      },
      {
        text: 'Контакты',
        link: '/contacts'
      }
    ]
  })
}
</script>

<style lang="scss" scoped>
$text-color: #fff;

.sidebar {
  width: 300px;
  padding: 30px 25px;
  height: 100vh;
  position: fixed;
  background-color: #0057b1;
  top: 0;
  left: 0;
  z-index: 1;
}

.logo {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: #ffffff;

  &__img {
    width: 50px;
  }

  &__name {
    margin-left: 10px;
    font-weight: 700;
    font-size: 20px;
    text-transform: uppercase;
  }
}

.sidebar-menu {
  margin-top: 70px;
  margin-bottom: 75px;
  list-style: none;
  padding-left: 0;

  .sidebar-link {
    font-size: 21px;
    line-height: 30px;
    color: $text-color;

    &:last-child {
      font-weight: bold;
    }
  }
}

.record {
  margin-bottom: 80px;
}

.phone {
  margin-bottom: 35px;
  width: 250px;

  .sidebar-info-tel {
    color: $text-color;
    font-size: 21px;
    font-weight: 600;
    line-height: normal;
  }
}

.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}

.copyright {
  margin-bottom: 30px;
  font-size: 12px;
  color: #ffffff;
}
</style>
