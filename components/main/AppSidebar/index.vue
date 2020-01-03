<template>
  <aside class="sidebar">
    <nuxt-link to="/">
      <img src="../../../assets/images/logo.svg" alt="logo" />
    </nuxt-link>

    <ul class="sidebar-menu">
      <li class="sidebar-item">
        <nuxt-link to="/services" class="sidebar-link">Услуги</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/about" class="sidebar-link">О клинике</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/technology" class="sidebar-link">Технологии</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/doctors" class="sidebar-link">Врачи</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/ourwork" class="sidebar-link">Наши работы</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/patient" class="sidebar-link">Пациентам</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/contacts" class="sidebar-link">Контакты</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/payment" class="sidebar-link">Оплата услуг</nuxt-link>
      </li>
      <li class="sidebar-item">
        <nuxt-link to="/blog" class="sidebar-link">Блог</nuxt-link>
      </li>
    </ul>

    <div class="record">
      <a @click.prevent="dialog = true" href="#" class="record-link">
        Записаться <br />на приём
      </a>
    </div>

    <div class="phone">
      <a href="tel:+79880009988" class="sidebar-info-tel">+7 (988) 000-99-88</a>
    </div>

    <div class="social"></div>

    <div class="copyright">
      <p>
        1997—2019 &copy; АГАМИ <br />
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
                <v-text-field label="Фамилье Имя Отчество" required />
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
    dialog: false
  })
}
</script>

<style lang="scss" scoped>
$text-color: #fff;

.sidebar {
  width: 300px;
  padding: 30px 55px;
  height: 100vh;
  position: fixed;
  background-color: #0057b1;
  top: 0;
  left: 0;
  z-index: 1;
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

  .record-link {
    font-size: 21px;
    font-weight: bold;
    color: $text-color;
  }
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
}
</style>
