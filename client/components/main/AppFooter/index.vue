<template>
  <footer class="footer">
    <div class="footer__left copyright">
      <p class="copyright__text">
        368105, Стальское, ул. улица Чкалова, д. 1
      </p>
    </div>
    <div class="footer__right make-site">
      <a href="http://alisultanov.ru/" target="_blank" class="make-site__link">
        Разработка сайта alisultanov.ru
      </a>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style lang="scss" scoped>
.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  line-height: 20px;
  padding-top: 15px;
  padding-bottom: 15px;
  color: #000;
}

.copyright {
  &__text {
    margin: 0;
  }
}
</style>
