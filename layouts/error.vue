<template>
  <v-app>
    <h1>
      Ошибка, страница не найдена
    </h1>
    <nuxt-link to="/">
      Прейти на главную страницу
    </nuxt-link>
  </v-app>
</template>

<script>
export default {
  layout: 'ErrorLayout',
  head() {
    return {
      title: 'Страница не найдена'
    }
  }
}
</script>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
