<template>
  <v-card class="elevation-12">
    <v-toolbar color="primary" dark flat>
      <v-toolbar-title>Авторизация</v-toolbar-title>
    </v-toolbar>
    <v-card-text>
      <v-form>
        <v-text-field
          v-model="login"
          label="Login"
          name="login"
          prepend-icon="person"
          type="text"
        />

        <v-text-field
          v-model="password"
          id="password"
          label="Password"
          name="password"
          prepend-icon="lock"
          type="password"
        />
      </v-form>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn color="primary" @click="handleLoginClick">Войти</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  layout: 'login',

  data() {
    return {
      login: '',
      password: ''
    }
  },

  methods: {
    handleLoginClick() {
      this.$router.push('/admin')
    }
  }
}
</script>
