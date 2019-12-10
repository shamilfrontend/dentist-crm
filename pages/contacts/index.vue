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
          <p class="mid-contacts-text">
            <span>Телефон:</span> <br />
            +7 (988) 777-77-77 <br />
            <span>E-mail:</span> zubov.net <br />
            <span>Telegram:</span> centerZubov <br />
            <span>Viber:</span> +7 (988) 777-77-77 <br />
            <span>WhatsApp:</span> +7 (977) 777-77-77
          </p>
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
    <div class="contacts-footer wrapper">
      <div class="footer-left-column">
        <p class="left-column-text">
          368109, Стальское, ул. Будет позже, д. пока нет
        </p>
      </div>
      <div class="footer-right-column">
        <a href="#" class="right-column-text">Контактная информация</a>
        <a href="#" class="right-column-text">Правовая информация</a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Contacts'
}
</script>

<style scoped lang="scss">
.wrapper {
  margin: 65px 65px 0 65px;

  .contacts-title {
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

.contacts-footer {
  display: flex;
  justify-content: space-between;
  margin-bottom: 40px;

  .left-column-text {
    font-size: 15px;
    color: rgba(0, 0, 0, 0.63);
  }
  .right-column-text {
    font-size: 15px;
    color: rgba(0, 0, 0, 0.63);
    margin-left: 30px;
  }
}
</style>
