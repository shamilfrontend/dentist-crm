<template>
  <div class="about">
    <h1>О стоматологии</h1>
    <img src="/admin.jpg" class="photo" alt="admin" />
    <div class="content-wrapper">
      <p>Добрый день!</p>
      <p>Меня зовут Муслим Гаммадаев.</p>
      <p>
        Продолжение следует...
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>

<style lang="scss" scoped>
.about {
  &::after {
    content: '';
    display: block;
    clear: both;
  }
}

.photo {
  margin-bottom: 10px;
  margin-right: 30px;
  width: 350px;
  float: left;
}

.content-wrapper {
  p {
    font-size: 16px;
    margin-bottom: 25px;

    a {
      text-decoration: underline;
      color: #38bcff;
    }
  }
}
</style>
