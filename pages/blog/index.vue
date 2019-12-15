<template>
  <div class="blog-page">
    <h1>Блог</h1>

    <ul class="blog-list">
      <li v-for="i in 5" :key="i" class="blog-item">
        <img
          src="../../assets/images/blog/new_hardware.jpg"
          alt="img"
          class="blog-item__image"
        />
        <h2 class="blog-item__title">Мое новое железо на 2019-2020 г.</h2>
        <p class="blog-item__text">
          В этой статье поделюсь с вами списком своего оборудования, которое
          буду использовать для работы в ближайшем будущем. Начну с того, что
          последние несколько лет я работал за моноблоком (монитор и все
          компоненты в одном корпусе) Apple iMac 27 в паре со вторым дисплеем
          Apple Cinema, также в 27 дюймов. На заднем плане этой фотографии
          хорошо видны и iMac […]
        </p>
        <button class="blog-item__btn">Читать</button>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'BlogPage'
}
</script>

<style lang="scss" scoped>
@import '../../assets/styles/mixins/list-style-clear.scss';

$margin-bottom: 12px;

.blog-list {
  @include list-style-clear;

  display: grid;
  grid-template-columns: 50% 50%;
  grid-column-gap: 20px;
  grid-row-gap: 40px;
}

.blog-item {
  &__image {
    display: block;
    width: 100%;
    margin-bottom: $margin-bottom;
  }

  &__title {
    font-size: 24px;
    line-height: 30px;
    margin-top: 0;
    margin-bottom: $margin-bottom;
    text-transform: uppercase;
  }

  &__text {
    margin-top: 0;
    margin-bottom: $margin-bottom;
  }

  &__btn {
    background-color: #00b0eb;
    border-color: #00b0eb;
    font-weight: 700;
    text-transform: uppercase;
    width: 160px;
    height: 41px;
    line-height: 40px;
    font-size: 22px;
    padding: 0;
    margin-left: 5px;
    transition: background-color 0.3s;
    color: #fff;

    &:hover {
      border-color: #47d1ff;
      background-color: #47d1ff;
    }
  }
}
</style>
