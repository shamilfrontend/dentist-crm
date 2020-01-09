<template>
  <!--
     1 Сделать верстка по аналогу https://www.agami.ru/feedback/
     Фотка по умолчанию /user-avatar.png поставим слева
     Справа див и внутри ФИО или Имя и под ним текст
     2 Сделать функционал добавления, кнопку + модальное окно,
      Имя и текст, кнопки Добавить и Отмена
     -->
  <div class="reviews-content">
    <div class="title-flex">
      <h1>Отзывы</h1>
      <div class="reviews-btn">
        <v-btn @click.prevent="dialog = true" color="primary">
          Оставить отзыв
        </v-btn>
      </div>
    </div>
    <v-dialog v-model="dialog" persistent max-width="600px">
      <v-card>
        <v-card-title>
          <span class="headline">Оставить отзыв</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-text-field label="Фамилье Имя Отчество" required />
              </v-col>
              <v-col cols="12">
                <v-text-field label="Отзыв" type="text" required />
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions class="button-group">
          <v-btn @click="dialog = false" color="error">Отмена</v-btn>
          <v-btn @click="dialog = false" color="primary">Подтвердить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Михаил Ефремов</h2>
        <p>
          Зная мой страх перед лечением зубов, друзья посоветовали мне
          обратиться в клинику Агами. Там существует новая методика – седация.
          Это медикаментозный сон, в который погружают пациента на время всех
          необходимых манипуляций по лечению и восстановлению зубов. Я решил
          поэкспериментировать. Ведь все равно хуже не будет. И каково же было
          мое удивление, когда после трех посещений клиники Агами я вылечил без
          стресса, страха и нервов все свои зубы!
        </p>
      </div>
    </div>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Падва Генрих Павлович</h2>
        <p>
          Благодарю клинику АГАМИ за многолетнюю заботу о моем здоровье, ценю за
          оперативность, профессионализм сотрудников и умение всегда найти
          удобное время для приема в моем плотном графике.
        </p>
      </div>
    </div>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Михаил Лабковский</h2>
        <p>
          Я, Михаил Лабковский, хочу выразить благодарность всему персоналу
          клиники АГАМИ за отлично выполненную работу и профессионализм! Спасибо
          за то, что помогаете людям улыбаться и чувствовать себя уверенно!
        </p>
      </div>
    </div>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Анастасия Меськова</h2>
        <p>
          Ихаааааа!!! Наконец то! Удалила зуб мудрости, который мучал меня уже
          несколько лет. Какие же золотые руки у доктора. Я готовилась к
          страшному, так как последний раз зуб удаляла лет в 10))) А в итоге все
          пропустила,то есть я даже не заметила как! Я думала он там все
          подготавливается а оказалось, что уже все...Прощай зуб! Я точно не
          буду скучать! agami спасибо за таких крутых врачей!
        </p>
      </div>
    </div>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Гарик Cукачев</h2>
        <p>
          Я побывал в разных клиниках, но в итоге остановился на АГАМИ. Нужно
          было сделать большой объем работ, мне сказали, что в АГАМИ лучше всех
          делают имплантацию. Друзья (в частности, Михаил Ефремов) подтвердил,
          что это так. Я убедился на собственном опыте, что в этой клинике,
          действительно, очень высокий уровень врачей.
        </p>
      </div>
    </div>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Владимир Фридкес</h2>
        <p>
          Кажется я мучился с зубами всю жизнь, с самого детства. И ещё помню
          жуткий страх перед стоматологами. Так было пока я не познакомился с
          основателем клиники Борисом Павловичем Агами. Прошло уже думаю лет 18.
          С тех пор лечусь только здесь, и не было ни одной проблемы за это
          время, которую врачи клиники не смогли решить. Спасибо вам огромное!
        </p>
      </div>
    </div>
    <div class="reviews-item">
      <img class="photo" src="/user-avatar.png" alt="photo" />
      <div class="item-wrap">
        <h2>Анастасия Макеева</h2>
        <p>
          Как же я боюсь стоматологов. Хоть мне и повезло с зубами, но все же
          каждые полгода я заставляю себя проходить проверку. Тряслась, боялась,
          но все хорошо. Хорошо когда тебе в этом помогают профессионалы!
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReviewsPage',

  data: () => ({
    dialog: false
  })
}
</script>

<style scoped lang="scss">
.title-flex {
  display: flex;
  justify-content: space-between;

  .reviews-btn {
    margin: 0.67em 0;
    padding: 1em 0;
  }
}

.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}

.reviews-item {
  margin-bottom: 50px;
  border: 1px solid #00b0eb;
  display: flex;
  justify-content: space-between;

  .item-wrap {
    margin: 25px 35px;

    & h2 {
      font-size: 24px;
      color: #0057b1;
      margin-bottom: 20px;
    }

    & p {
      font-size: 15px;
      line-height: 25px;
      color: #454545;
    }
  }
}
.photo {
  width: 240px;
}
</style>
