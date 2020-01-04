<template>
  <div>
    <v-btn @click="isDialogShown = true" class="mb-5" color="primary">
      Добавить сотрудника
    </v-btn>

    <v-dialog v-model="isDialogShown" width="420px">
      <v-card>
        <v-card-title class="blue darken-3 title">
          Добавить сотрудника
        </v-card-title>
        <v-container>
          <v-row class="mx-2">
            <v-col cols="12">
              <v-text-field
                v-model="formData.email"
                type="email"
                placeholder="Email"
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="formData.password"
                type="password"
                placeholder="Пароль"
              />
            </v-col>
            <v-col cols="12">
              <v-text-field v-model="formData.name" placeholder="Имя" />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="formData.phone"
                type="tel"
                placeholder="Номер телефона"
              />
            </v-col>
            <v-col cols="12">
              <v-select
                v-model="formData.role"
                :items="rolesList"
                item-text="text"
                item-value="value"
                label="Выберите роль"
              />
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions class="button-group">
          <v-btn @click="isDialogShown = false" color="error">Закрыть</v-btn>
          <v-btn
            @click="handleAddUserClick"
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
  name: 'AddUser',

  data: () => ({
    isLoading: false,
    isDialogShown: false,
    rolesList: [
      {
        text: 'Администратор',
        value: 'admin'
      },
      {
        text: 'Менеджер',
        value: 'manager'
      }
    ],
    formData: {
      email: '',
      password: '',
      name: '',
      phone: '',
      role: ''
    }
  }),

  methods: {
    async handleAddUserClick() {
      try {
        this.isLoading = true

        const user = await this.$axios.$post(
          '/api/v1/user/create',
          this.formData
        )

        this.$emit('after-add-user', user)

        this.$notify({
          group: 'admin',
          type: 'success',
          text: 'Сотрудник успешно добавлен'
        })

        this.isDialogShown = false

        this.clearFormData()
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: 'Ошибка при добавлении сотрудника'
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
