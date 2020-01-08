<template>
  <div class="contacts-page">
    <div class="contacts-page__content">
      <h1 class="contacts-page__title">Контакты</h1>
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
      <iframe
        class="map-iframe"
        src="https://yandex.ru/map-widget/v1/?um=constructor%3A74fc9abb2054c5cc8c21157be9c5c9528967d5901ccba12d21fff620947920db&amp;source=constructor"
        width="100%"
        height="523"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactsPage'
}
</script>

<style scoped lang="scss">
.contacts-page {
  &__content {
    padding: 65px 65px 40px;
  }

  &__title {
    line-height: 1em;
    margin-top: 0;
    font-size: 50px;
    color: rgba(0, 0, 0, 0.8);
  }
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

.map-iframe {
  border: none;
}
</style>
