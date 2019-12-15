<template>
  <div class="our-work">
    <h1 class="our-work__title">Наши работы</h1>

    <ul class="works-list">
      <li class="works-list__item">
        <a href="#">
          <img
            src="../../assets/images/work.jpg"
            alt="image"
            class="works-list__image"
          />
        </a>
        <p class="works-list__description">
          Имплантация зубов, Протезирование зубов
        </p>
        <a href="#" class="works-list__link">
          Восстановление зубных рядов верхней и нижней челюсти
        </a>
      </li>
      <li class="works-list__item">
        <a href="#">
          <img
            src="../../assets/images/work.jpg"
            alt="image"
            class="works-list__image"
          />
        </a>
        <p class="works-list__description">
          Имплантация зубов, Протезирование зубов
        </p>
        <a href="#" class="works-list__link">
          Восстановление зубных рядов верхней и нижней челюсти
        </a>
      </li>
      <li class="works-list__item">
        <a href="#">
          <img
            src="../../assets/images/work.jpg"
            alt="image"
            class="works-list__image"
          />
        </a>
        <p class="works-list__description">
          Имплантация зубов, Протезирование зубов
        </p>
        <a href="#" class="works-list__link">
          Восстановление зубных рядов верхней и нижней челюсти
        </a>
      </li>
      <li class="works-list__item">
        <a href="#">
          <img
            src="../../assets/images/work.jpg"
            alt="image"
            class="works-list__image"
          />
        </a>
        <p class="works-list__description">
          Имплантация зубов, Протезирование зубов
        </p>
        <a href="#" class="works-list__link">
          Восстановление зубных рядов верхней и нижней челюсти
        </a>
      </li>
      <li class="works-list__item">
        <a href="#">
          <img
            src="../../assets/images/work.jpg"
            alt="image"
            class="works-list__image"
          />
        </a>
        <p class="works-list__description">
          Имплантация зубов, Протезирование зубов
        </p>
        <a href="#" class="works-list__link">
          Восстановление зубных рядов верхней и нижней челюсти
        </a>
      </li>
      <li class="works-list__item">
        <a href="#">
          <img
            src="../../assets/images/work.jpg"
            alt="image"
            class="works-list__image"
          />
        </a>
        <p class="works-list__description">
          Имплантация зубов, Протезирование зубов
        </p>
        <a href="#" class="works-list__link">
          Восстановление зубных рядов верхней и нижней челюсти
        </a>
      </li>
    </ul>

    <app-footer />
  </div>
</template>

<script>
import AppFooter from '@/components/main/AppFooter'

export default {
  name: 'OurWork',

  components: {
    AppFooter
  },

  layout: 'default'
}
</script>

<style scoped lang="scss">
.our-work {
  padding: 45px 45px 40px;

  &__title {
    line-height: 1em;
    margin-top: 0;
    font-size: 50px;
    color: rgba(0, 0, 0, 0.8);
  }
}

.works-list {
  list-style: none;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  padding-left: 0;

  &__item {
    width: 33%;
    padding-right: 15px;
    padding-bottom: 60px;
    position: relative;
  }

  &__image {
    width: 100%;
  }

  &__description {
    font-size: 15px;
    line-height: 25px;
    color: #454545;
    margin-top: 24px;
    margin-bottom: 9px;
  }

  &__link {
    font-weight: 600;
    font-size: 20px;
    line-height: 30px;
    color: #0057b1;
    text-decoration: none;
  }
}
</style>
