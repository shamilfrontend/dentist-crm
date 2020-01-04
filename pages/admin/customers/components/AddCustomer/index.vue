<template>
  <div>
    <v-btn @click="isDialogShown = true" class="mb-5" color="primary">
      Добавить клиента
    </v-btn>

    <v-dialog v-model="isDialogShown" width="420px">
      <v-card>
        <v-card-title class="blue darken-3 title">
          Создать клиента
        </v-card-title>
        <v-container>
          <v-row class="mx-2">
            <v-col cols="12">
              <v-text-field v-model="formData.name" placeholder="Имя клиента" />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="formData.phone"
                type="tel"
                placeholder="Номер телефона"
              />
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions class="button-group">
          <v-btn @click="isDialogShown = false" color="error">Закрыть</v-btn>
          <v-btn
            @click="handleAddCustomerClick"
            :loading="isLoading"
            color="primary"
          >
            Добавить
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'AddCustomer',

  data() {
    return {
      isDialogShown: false,
      isLoading: false,
      formData: {
        name: '',
        phone: ''
      }
    }
  },

  methods: {
    async handleAddCustomerClick() {
      this.isLoading = true
      try {
        const customer = await this.$axios.$post(
          '/api/v1/customer',
          this.formData
        )

        this.$emit('after-add-customer', customer)

        this.isDialogShown = false

        this.$notify({
          group: 'admin',
          type: 'success',
          text: 'Клиент успешно добавлен'
        })

        this.clearFormData()
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: 'Ошибка при добавлении клиента'
        })
      }
      this.isLoading = false
    },

    clearFormData() {
      this.formData.email = ''
      this.formData.password = ''
      this.formData.name = ''
      this.formData.phone = ''
      this.formData.role = ''
    }
  }
}
</script>

<style scoped lang="scss">
.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}

.title {
  position: sticky;
  top: 0;
  z-index: 1;
  color: #fff;
  justify-content: center;
}
</style>
