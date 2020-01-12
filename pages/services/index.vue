<template>
  <div class="services-page">
    <h1 class="services-page__title">Услуги и цены</h1>
    <v-row justify="center">
      <v-expansion-panels accordion>
        <v-expansion-panel
          v-for="item in servicesList"
          :key="item._id"
          class="services-item"
        >
          <v-expansion-panel-header class="services-item__name">
            {{ item.name }}
          </v-expansion-panel-header>

          <v-expansion-panel-content class="services-item__text">
            {{ item.text }}
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'ServicesPage',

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

<style scoped lang="scss"></style>
