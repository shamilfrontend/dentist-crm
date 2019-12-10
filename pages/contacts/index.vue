<template>
  <div class="contacts">
    <div class="wrapper">
      <h1 class="contacts-title">Контакты</h1>
      <div class="flex-wrap">
        <div class="contacts-left">
          <p class="contacts-left-text">
            368109, Стальское, <br />
            ул. Будет позже, д. пока нет
          </p>
        </div>
        <div class="mid-contacts">
          <ul class="mid-contacts-text">
            <li>
              <strong>Телефон:</strong>
              <span class="phone" style="display:block;">
                <a href="">+7 (988) 777-77-77</a>
              </span>
            </li>
            <li>
              <strong>E-mail:</strong>
              <span>admin@zubov.net</span>
            </li>
            <li>
              <strong>Telegram:</strong>
              <span>centerZubov</span>
            </li>
            <li>
              <strong>Viber:</strong>
              <span>+7 (977) 777-77-77</span>
            </li>
            <li>
              <strong>WhatsApp:</strong>
              <span>+7 (977) 777-77-77</span>
            </li>
          </ul>
        </div>
        <div class="contacts-right">
          <p class="contacts-right-text">
            <span>Мы работаем:</span> <br />
            <span>Понедельник-пятница</span> — с 17:00 до 18:00 <br />
            <span>Суббота, воскресение</span> — с 19:00 до 20:00
          </p>
        </div>
      </div>
    </div>
    <iframe
      src="https://yandex.ru/map-widget/v1/?um=constructor%3A686b9c4dac22827e561c001688405eee622d8e29208df18b63eab3e2225c911e&amp;source=constructor"
      width="100%"
      height="450"
      frameborder="0"
    ></iframe>
    <div class="record-contacts">
      <h2 class="record-contacts-title"><a href="#">Записаться на прием</a></h2>
    </div>
    <app-footer />
  </div>
</template>

<script>
import AppFooter from '@/components/main/AppFooter'

export default {
  name: 'Contacts',

  components: {
    AppFooter
  }
}
</script>

<style scoped lang="scss">
.wrapper {
  padding: 65px 65px 40px;

  .contacts-title {
    line-height: 1em;
    margin-top: 0;
    font-size: 50px;
    color: rgba(0, 0, 0, 0.8);
  }

  .flex-wrap {
    display: flex;
    justify-content: space-between;
    margin-bottom: 150px;
    font-size: 15px;

    .mid-contacts span {
      font-weight: bold;
    }
    .contacts-right span {
      font-weight: bold;
    }
  }
}
.record-contacts {
  text-align: center;
  font-size: 25px;
  background-color: rgba(0, 4, 255, 0.65);
  padding: 35px 0;
}
.record-contacts a {
  color: #ffffff;
}
</style>
