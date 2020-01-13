<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Услуги и цены</h1>
        </v-col>
      </v-row>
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
  })
}
</script>

<style scoped lang="scss">
.admin-page {
  &__title {
    margin-bottom: 30px;
    padding: 16px 0;
    font-size: 30px;
  }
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
    }
  }
}
</style>
