<template>
  <div class="not-found">
    <img src="../assets/images/404.jpg" alt="not found" />
    <div>
      <nuxt-link to="/">Перейти на главную</nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Error'
}
</script>

<style scoped>
.not-found {
  text-align: center;
}
</style>
