<template>
  <div class="wrapper">
    <aside class="sidebar">
      <!--      <a href="index.vue">-->
      <!--        <img src="" alt="logo" />-->
      <!--      </a>-->

      <ul class="sidebar-menu">
        <li class="sidebar-item">
          <a href="#" class="sidebar-link">Услуги</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">О клинике</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">Технологии</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">Врачи</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">Наши работы</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">Пациентам</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">Контакты</a>
        </li>
        <li class="sidebar-item">
          <a href="" class="sidebar-link">Оплата услуг</a>
        </li>
      </ul>
      <div class="record">
        <a href="#" class="record-link"
          >Записаться <br />
          на приём</a
        >
      </div>
      <div class="phone">
        <a href="tel:+79880009988" class="sidebar-info-tel"
          >+7 (988) 000-99-88</a
        >
      </div>
      <div class="social"></div>
      <div class="copyright">
        <p>
          1997—2019 &copy; АГАМИ <br />
          Стоматологическая клиника
        </p>
      </div>
    </aside>
    <div class="page-content">
      <p v-for="i in 10000" :key="i">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur aut
        autem dignissimos dolores eligendi inventore laudantium optio porro
        rerum tempore?
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'IndexPage'
}
</script>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

.sidebar {
  width: 300px;
  padding: 30px 55px;
  height: 100vh;
  position: fixed;
  background: #0057b1;
  top: 0;
  left: 0;
}

.sidebar-menu {
  margin-top: 70px;
  margin-bottom: 75px;
  list-style: none;
  padding-left: 0;
}

.sidebar-link {
  font-size: 21px;
  line-height: 30px;
  color: #ffffff;
}

li:last-child {
  font-weight: bold;
}

.record {
  margin-bottom: 80px;
}

.record-link {
  font-size: 21px;
  font-weight: bold;
  color: #ffffff;
}

.phone {
  margin-bottom: 35px;
  width: 250px;
}

.sidebar-info-tel {
  color: #ffffff;
  font-size: 21px;
  font-weight: 600;
  line-height: normal;
}

.copyright {
  margin-bottom: 30px;
  font-size: 12px;
}

.page-content {
  margin-left: 300px;
  padding: 10px;
  background-color: #fff;
  color: #000;
}
</style>
