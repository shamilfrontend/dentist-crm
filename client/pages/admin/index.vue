<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Панель управления</h1>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="6">
          <div class="card">
            <h3 class="card__title">Текущее расписание</h3>
            <p>Тут будет какое нибудь расписание</p>
          </div>
        </v-col>
        <v-col cols="3">
          <div class="card">
            <h3 class="card__title">Клиентов сегодня</h3>
            <p class="green-text">100</p>
          </div>
        </v-col>
        <v-col cols="3">
          <div class="card">
            <h3 class="card__title">Доход за сегодня</h3>
            <p class="green-text">59 000 р</p>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'AdminPage',

  layout: 'admin'
}
</script>

<style lang="scss" scoped>
.card {
  padding: 16px;
  background-color: #fff;
  box-shadow: 0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14),
    0 1px 5px 0 rgba(0, 0, 0, 0.12);

  &__title {
    margin-bottom: 10px;
    font-size: 20px;
    text-transform: uppercase;
  }
}

.green-text {
  margin: 0;
  font-weight: 700;
  font-size: 30px;
  color: #008000;
}
</style>
