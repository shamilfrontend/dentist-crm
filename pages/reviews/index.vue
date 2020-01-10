<template>
  <div class="reviews-page">
    <div class="reviews-page__header">
      <h1 class="reviews-page__title">Отзывы</h1>
      <v-btn @click="dialog = true" type="button" color="primary">
        Оставить отзыв
      </v-btn>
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
                <v-text-field
                  v-model="formData.name"
                  label="Ваше имя"
                  required
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="formData.text"
                  rows="10"
                  label="Ваш отзыв"
                  required
                />
              </v-col>
              <v-col cols="12">
                <pre>{{ formData }}</pre>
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

    <div v-for="item in reviews" :key="item._id" class="reviews-item">
      <img class="reviews-item__photo" src="/user-avatar.png" alt="photo" />
      <div class="reviews-item__content">
        <h2 class="reviews-item__name">{{ item.name }}</h2>
        <p class="reviews-item__text">{{ item.text }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ReviewsPage',

  data: () => ({
    dialog: false,
    formData: {
      name: '',
      text: ''
    },
    reviews: [
      {
        _id: 0,
        name: 'Михаил Ефремов',
        text:
          'Зная мой страх перед лечением зубов, друзья посоветовали мне обратиться в клинику Агами. Там существует новая методика – седация. Это медикаментозный сон, в который погружают пациента на время всех необходимых манипуляций по лечению и восстановлению зубов. Я решил поэкспериментировать. Ведь все равно хуже не будет. И каково же было мое удивление, когда после трех посещений клиники Агами я вылечил без стресса, страха и нервов все свои зубы!'
      },
      {
        _id: 1,
        name: 'Олег Петров',
        text:
          'Зная мой страх перед лечением зубов, друзья посоветовали мне обратиться в клинику Агами. Там существует новая методика – седация. Это медикаментозный сон, в который погружают пациента на время всех необходимых манипуляций по лечению и восстановлению зубов. Я решил поэкспериментировать. Ведь все равно хуже не будет. И каково же было мое удивление, когда после трех посещений клиники Агами я вылечил без стресса, страха и нервов все свои зубы!'
      },
      {
        _id: 2,
        name: 'Конор Ефремов',
        text:
          'Зная мой страх перед лечением зубов, друзья посоветовали мне обратиться в клинику Агами. Там существует новая методика – седация. Это медикаментозный сон, в который погружают пациента на время всех необходимых манипуляций по лечению и восстановлению зубов. Я решил поэкспериментировать. Ведь все равно хуже не будет. И каково же было мое удивление, когда после трех посещений клиники Агами я вылечил без стресса, страха и нервов все свои зубы!'
      }
    ]
  }),

  methods: {
    handleSendBtnClick() {
      this.reviews.push({
        _id: Date.now(),
        name: this.formData.name,
        text: this.formData.text
      })

      this.$notify({
        group: 'admin',
        type: 'success',
        text: 'Отзыв успешно добавлен'
      })

      this.dialog = false
    }
  }
}
</script>

<style scoped lang="scss">
.reviews-page {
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

.reviews-item {
  margin-bottom: 50px;
  border: 1px solid #00b0eb;
  display: flex;

  &__photo {
    width: 240px;
  }

  &__content {
    margin: 25px 35px;
  }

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
}
</style>
