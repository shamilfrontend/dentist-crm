<template>
  <div class="login-page">
    <h1 class="login-page__title text-center">Авторизация</h1>
    <v-form ref="form" v-model="valid" class="login-page__form" lazy-validation>
      <v-text-field
        id="email"
        v-model="form.email"
        :rules="emailRules"
        label="Email"
        type="text"
        required
      />

      <v-text-field
        id="password"
        v-model="form.password"
        :rules="passwordRules"
        label="Пароль"
        type="password"
        required
      />
    </v-form>
    <div class="login-page__actions">
      <v-btn
        @click="handleLoginClick"
        :loading="isLoading"
        color="primary"
        block
      >
        Войти
      </v-btn>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',

  layout: 'empty',

  data() {
    return {
      isLoading: false,
      valid: true,
      form: {
        email: '',
        password: ''
      },
      emailRules: [
        (value) => !!value || 'Поле Email не должно быть пустым',
        (value) => /.+@.+\..+/.test(value) || 'Введен неверный E-mail'
      ],
      passwordRules: [(value) => !!value || 'Поле Пароль не должно быть пустым']
    }
  },

  methods: {
    handleLoginClick() {
      if (!this.$refs.form.validate()) return
      if (!Object.values(this.form).every(Boolean)) return
      this.isLoading = true
      this.$router.push('/admin', () => {
        this.isLoading = false
      })
    }
  }
}
</script>

<style lang="scss" scoped>
$padding-indent: 20px;

.login-page {
  background-color: var(--color-dark-gray);
  color: var(--color-white);

  &__title {
    margin: 0;
    padding: $padding-indent;
  }

  &__form {
    padding: $padding-indent;
  }

  &__actions {
    padding: $padding-indent;
  }
}
</style>
