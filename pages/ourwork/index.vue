<template>
  <div class="work">
    <div class="wrapper">
      <h1>Наши работы</h1>
      <div class="service"></div>
      <ul class="works">
        <li class="works-list">
          <a href="#" class="layer-one">
            <img src="../../assets/images/work.jpg" alt="/" />
          </a>
          <p>Имплантация зубов, Протезирование зубов</p>
          <a href="#">Восстановление зубных рядов верхней и нижней челюсти</a>
        </li>
        <li class="works-list">
          <img src="../../assets/images/work.jpg" alt="/" />
          <p>Имплантация зубов, Протезирование зубов</p>
          <a href="#">Восстановление зубных рядов верхней и нижней челюсти</a>
        </li>
        <li class="works-list">
          <img src="../../assets/images/work.jpg" alt="/" />
          <p>Имплантация зубов, Протезирование зубов</p>
          <a href="#">Восстановление зубных рядов верхней и нижней челюсти</a>
        </li>
        <li class="works-list">
          <img src="../../assets/images/work.jpg" alt="/" />
          <p>Имплантация зубов, Протезирование зубов</p>
          <a href="#">Восстановление зубных рядов верхней и нижней челюсти</a>
        </li>
        <li class="works-list">
          <img src="../../assets/images/work.jpg" alt="/" />
          <p>Имплантация зубов, Протезирование зубов</p>
          <a href="#">Восстановление зубных рядов верхней и нижней челюсти</a>
        </li>
        <li class="works-list">
          <img src="../../assets/images/work.jpg" alt="/" />
          <p>Имплантация зубов, Протезирование зубов</p>
          <a href="#">Восстановление зубных рядов верхней и нижней челюсти</a>
        </li>
      </ul>
    </div>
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
.wrapper {
  padding: 45px 45px 40px;
  .work {
  }
  h1 {
    line-height: 1em;
    margin-top: 0;
    font-size: 50px;
    color: rgba(0, 0, 0, 0.8);
  }
  .works {
    list-style: none;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;

    .works-list {
      width: 33%;
      padding-right: 15px;
      padding-bottom: 60px;
      position: relative;

      img {
        width: 411px;
        height: 411px;
      }
      p {
        font-size: 15px;
        line-height: 25px;
        color: #454545;
        margin-top: 24px;
        margin-bottom: 9px;
        display: block;
        font-family: 'Montserrat', sans-serif;
      }
      a {
        font-weight: 600;
        font-size: 20px;
        line-height: 30px;
        color: #0057b1;
        text-decoration: none;
        font-family: 'Montserrat', sans-serif;
      }
    }
    .layer-two:hover {
      z-index: 1;
    }
  }
}
</style>
