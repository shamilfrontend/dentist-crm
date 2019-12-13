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
              <span class="phone">
                <a href="">+7 (988) 777-77-77</a>
              </span>
            </li>
            <li>
              <strong>E-mail:</strong>
              <span>
                <a href="">admin@zubov.net</a>
              </span>
            </li>
            <li>
              <strong>Telegram:</strong>
              <span>
                <a href="">centerZubov</a>
              </span>
            </li>
            <li>
              <strong>Viber:</strong>
              <span>
                <a href="">+7 (977) 777-77-77</a>
              </span>
            </li>
            <li>
              <strong>WhatsApp:</strong>
              <span>
                <a href="">+7 (977) 777-77-77</a>
              </span>
            </li>
          </ul>
        </div>
        <div class="contacts-right">
          <h2 class="contacts-right-title">
            Мы работаем:
          </h2>
          <p>
            <strong>Понедельник-пятница</strong>
            <span>
              — с 17:00 до 18:00
            </span>
          </p>
          <p>
            <strong>Суббота, воскресение</strong>
            <span>
              — с 19:00 до 20:00
            </span>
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

    .mid-contacts-text {
      list-style: none;
    }

    .contacts-right {
      &-title {
        font-size: 20px;
        font-weight: bold;
      }
      p {
        margin-bottom: 0;
      }
    }
  }
}
</style>
