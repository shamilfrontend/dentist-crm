<template>
  <div class="about-page">
    <h1 class="about-page__title">О стоматологии</h1>
    <img src="/admin.jpg" class="about-page__photo" alt="admin" />
    <div class="about-page__content">
      <p>Добрый день!</p>
      <p>Меня зовут Муслим Гаммадаев.</p>
      <p>
        Продолжение следует...
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>

<style lang="scss" scoped>
.about-page {
  &::after {
    content: '';
    display: block;
    clear: both;
  }

  &__photo {
    margin-bottom: 10px;
    margin-right: 30px;
    width: 350px;
    float: left;
  }

  &__content {
    p {
      font-size: 16px;
      margin-bottom: 25px;
    }
  }
}
</style>
