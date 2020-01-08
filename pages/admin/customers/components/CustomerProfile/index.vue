<template>
  <div class="customer-profile">
    <v-row>
      <v-col cols="12">
        <img
          :draggable="false"
          :src="`/${customer.avatar}`"
          class="customer-profile__image"
          alt="фотография клиента"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <v-btn color="primary" class="mb-3" block>Обновить фотография</v-btn>
        <v-btn color="success" class="mb-3" block>Записать на прием</v-btn>
        <v-btn color="error" class="mb-3" block>Удалить клиента</v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'CustomerProfile',

  props: {
    customer: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>

<style lang="scss" scoped>
.customer-profile {
  &__image {
    display: block;
    border-radius: 50%;
  }
}
</style>
