<template>
  <div class="faq-page">
    <div class="faq-page__header">
      <h1 class="faq-page__title">Вопрос - ответ</h1>
      <v-btn @click="dialog = true" type="button" color="primary">
        Задать вопрос
      </v-btn>
    </div>
    <div class="faq-page__content">
      <v-row justify="center">
        <v-expansion-panels accordion>
          <v-expansion-panel
            v-for="item in faqList"
            :key="item._id"
            class="faq-item"
          >
            <v-expansion-panel-header class="faq-item__text">
              {{ item.text }}
            </v-expansion-panel-header>
            <v-expansion-panel-content class="faq-item__answer">
              {{ item.answer }}
            </v-expansion-panel-content>
            <v-expansion-panel-content class="faq-item__name">
              {{ item.name }}
            </v-expansion-panel-content>
            <v-expansion-panel-content class="faq-item__email">
              <a href="/">{{ item.userEmail }}</a>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-row>
    </div>
    <v-dialog v-model="dialog" persistent max-width="800px">
      <v-card>
        <v-card-title>
          <span class="headline">Задать вопрос</span>
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-textarea
                  v-model="formData.text"
                  rows="10"
                  label="Ваш вопрос"
                  required
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model="formData.name"
                  label="Ваше имя"
                  required
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model="formData.userEmail"
                  label="@mail"
                  required
                />
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions class="button-group">
          <v-btn @click="dialog = false" color="error">Отмена</v-btn>
          <v-btn @click="handleSendBtnClick" color="primary">Отправить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'FaqPage',

  data: () => ({
    dialog: false,
    formData: {
      name: '',
      userEmail: '',
      text: ''
    },

    faqList: [
      {
        _id: 0,
        name: 'Магомед',
        userEmail: 'maga@mail.ru',
        text:
          'Здравствуйте, уважаемые доктора!  Обратилась в одну из клиник Москвы для постановки имплантов на нижнюю челюсть (на обе стороны, не на передние зубы!)  Врач направил к ортодонту для решения установки брекетов  на обе челюсти (на нижней есть 2 больших щели между зубами, расположенных симметрично, далее по 1-му зубу и ряд заканчивается, но я к ним привыкла и не испытываю неудобств), врач говорит, это нужно для правильной постановки и долгого служения имплантов. У меня правильный прикус, зубы ровные, дикция хорошая. Это решение у меня вызывает недоумение: так уж нужны брекеты в моем случае?  Это дополнительные расходы,  решение основного вопроса отодвигается на 8 месяцев, потом, как говорится, начинай сначала). Очень хотела бы услышать Ваше мнение. Спасибо.',
        answer:
          'Здравствуйте, Магомед. Сложно сказать, почему Вам посоветовали ортодонта. Как правило, некоторые коррекции зубного ряда происходят на этапе установки имплантатов и дальнейшем протезировании. Предлагаем Вам обратиться на консультацию к нам для осмотра и составления плана лечения для Вашего случая.'
      },
      {
        _id: 1,
        name: 'Ахмед',
        userEmail: 'ahma@mail.ru',
        text:
          'Уважаемые врачи, скажите, пожалуйста, является ли ревматоидный артрит и, как следствие, остеопороз противопоказаниями для имплантации зубов? От остеопороза принимаю только  Кальций D3 Никомед. Благодарю за ответ.',
        answer:
          'Здравствуйте, Ахмед. Указанные Вами заболевания сами по себе не являются абсолютными противопоказаниями для имплантации. Решающим аргументом будет результат компьютерной томографии и текущее состояние костной ткани. Возможно, что при подготовке к имплантации на некоторое время необходимо будет отменить или изменить прием препаратов, но для точного ответа Вам необходима консультация стоматолога и проведение компьютерной томографии.'
      },
      {
        _id: 2,
        name: 'Арсен',
        userEmail: 'arseniy@mail.ru',
        text:
          'Добрый вечер! Вчера я была на приеме у стоматолога. Доктор сказал, что у меня пульпит, просверлил, положил лекарство и поставил временную пломбу. Через 5 дней нужно будет убрать лекарство, а затем удалять нервы, пломбировать каналы и ставить постоянную пломбу. Сегодня боль стала невыносимой, даже обезболивающее не помогло. До посещения врача зуб меня так сильно не беспокоил. Что делать? Обратиться к врачу с острой болью или терпеть 5 дней?',
        answer:
          'Здравствуйте! В данном случае советую Вам снова обратиться к стоматологу, а не терпеть 5 дней.'
      },
      {
        _id: 3,
        name: 'Патимат',
        userEmail: 'patya@mail.ru',
        text:
          'Добрый день! Мужу 36 лет. Врачи поставили диагноз пародонтоз. На верхней челюсти зубы отсутствуют полностью. По снимкам врачи говорят, что надкостницы практически не осталось, и имплантация в неё не возможна. Подскажите, пожалуйста, в таком случае есть какие-то варианты протезирования, кроме съемных протезов?',
        answer:
          'Здравствуйте! Да, в таком случае восстановление жевательной функции тоже возможно, и мы часто в своей практике сталкиваемся с подобными случаями. Рекомендуем Вам прийти на консультацию для осмотра врача, проведения исследования и составления подробного плана лечения, но предварительно могу сказать, что, скорее всего, понадобится остеопластика (наращивание костной ткани) на верхней челюсти, имплантация зубов, а далее протезирование на имплантатах или коронками, или условно-съемной конструкцией. Чтобы точно оценить состояние полости рта и разработать эффективный и результативный план лечения, Вам необходимо будет обратиться к специалисту.'
      }
    ]
  }),
  methods: {
    handleSendBtnClick() {
      this.faqList.push({
        _id: Date.now(),
        name: this.formData.name,
        text: this.formData.text,
        userEmail: this.formData.userEmail,
        answer: this.formData.answer
      })

      this.$notify({
        group: 'admin',
        type: 'success',
        text: 'Вопрос отправлен'
      })

      this.dialog = false
    }
  }
}
</script>

<style lang="scss" scoped>
.faq-page {
  &__header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;
    padding: 16px 0;
  }

  &__title {
    margin: 0;
    font-size: 30px;
  }
}
.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}
.faq-item {
  margin-bottom: 5px;
  border: 1px solid #00b0eb;

  &__name {
    font-size: 24px;
    color: #0057b1;
    margin-bottom: 20px;
  }

  &__text {
    font-size: 15px;
    line-height: 25px;
    color: #454545;
  }

  &__answer {
    font-weight: bold;
    font-size: 15px;
    line-height: 25px;
    color: #454545;
  }

  &__email {
    font-weight: bold;
    font-size: 15px;
    line-height: 25px;
    color: #454545;
  }
}
</style>
