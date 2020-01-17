<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Услуги и цены</h1>
        </v-col>
      </v-row>

      <div class="services-btn">
        <v-btn @click="dialog = true" color="primary">
          Добавить услугу
        </v-btn>
      </div>

      <v-dialog v-model="dialog" persistent max-width="1000px">
        <v-card>
          <v-card-title>
            <span class="headline">Услуги и цены</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.name"
                    label="Введите заголовок услуги"
                    required
                  />
                </v-col>
                <v-col cols="12">
                  <v-text-field
                    v-model="formData.text"
                    label="Введите текст услуги"
                    required
                  />
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions class="button-group">
            <v-btn @click="dialog = false" color="error">Отмена</v-btn>
            <v-btn @click="handleSendBtnClick" color="primary">
              Добавить услугу
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <div class="admin-page__content">
        <v-expansion-panels accordion>
          <v-expansion-panel
            v-for="item in servicesList"
            :key="item._id"
            class="admin-item"
          >
            <v-expansion-panel-header class="admin-item__name">
              {{ item.name }}
            </v-expansion-panel-header>

            <v-expansion-panel-content class="admin-item__text">
              {{ item.text }}
              <!-- Нужны кнопки изменения и удаления -->
              <v-card-actions class="button-control">
                <v-btn @click="handleChangeBtnClick" color="primary">
                  Изменить
                </v-btn>
                <v-btn @click="handleDeleteBtnClick" color="error">
                  Удалить
                </v-btn>
              </v-card-actions>
              <v-switch :value="true">Показать/Скрыть</v-switch>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
      </div>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'AdminServicesPage',

  layout: 'admin',

  data: () => ({
    dialog: false,
    formData: {
      name: '',
      text: ''
    },

    servicesList: [
      {
        _id: 0,
        name: 'Терапевтическая стоматология',
        text:
          'Терапевтическая стоматология Эндодонтия - лечение каналов Лечение кист зубов Лечение кариеса'
      },
      {
        _id: 1,
        name: 'Хирургическая стоматология',
        text:
          'Имплантация зубов Синуслифтинг Остеопластика Удаление зубов без боли'
      },
      {
        _id: 2,
        name: 'Ортопедическая стоматология',
        text: 'Протезирование зубов Виниры'
      },
      {
        _id: 3,
        name: 'Гигиеническая стоматология',
        text:
          'Лечение флюороза зубов Профессиональная гигиена полости рта Отбеливание зубов ZOOM 4'
      }
    ]
  }),

  methods: {
    handleSendBtnClick() {
      this.servicesList.push({
        _id: Date.now(),
        name: this.formData.name,
        text: this.formData.text
      })

      this.$notify({
        group: 'admin',
        type: 'success',
        text: 'Услуга успешно добавлена'
      })

      this.dialog = false
    },

    handleChangeBtnClick() {
      this.servicesList.push({
        name: this.formData.name,
        text: this.formData.text
      })

      this.$notify({
        group: 'admin',
        type: 'success',
        text: 'Услуга изменена'
      })
    },

    handleDeleteBtnClick() {
      this.servicesList.push({
        name: this.formData.name,
        text: this.formData.text
      })

      this.$notify({
        group: 'admin',
        type: 'success',
        text: 'Услуга удалена'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.admin-item {
  margin-bottom: 20px;
  border: 1px solid #00b0eb;

  &__name {
    font-size: 24px;
    color: #0057b1;
    margin-bottom: 5px;
  }

  &__text {
    font-size: 15px;
    line-height: 25px;
    color: #454545;

    .button-control {
      padding: 20px 0 0;
    }
  }
}

.services-btn {
  margin-bottom: 20px;
}

.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}
</style>
