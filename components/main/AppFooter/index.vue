<template>
  <div class="footer">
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
  name: 'AppFooter'
}
</script>

<style lang="scss" scoped>
$text-color: rgba(0, 0, 0, 0.63);

.footer {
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
    font-size: 15px;
    padding-top: 25px;

    .left-column-text {
      color: $text-color;
    }

    .right-column-text {
      color: $text-color;
      margin-left: 30px;
    }
  }
}
</style>
