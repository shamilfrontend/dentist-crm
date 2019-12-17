<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Блог</h1>

    <nuxt-link to="/admin/blog/create">
      <v-btn>
        Создать
      </v-btn>
    </nuxt-link>

    <table class="blog-list" width="100%">
      <tr v-for="post in posts" :key="post._id" class="blog-item">
        <td>
          <img
            :src="post.imageUrl"
            width="100px"
            alt="img"
            class="blog-item__image"
          />
        </td>
        <td>
          <h2 class="blog-item__title">{{ post.title }}</h2>
        </td>
        <td>
          <p class="blog-item__text">{{ post.text }}</p>
        </td>
      </tr>
    </table>
  </div>
</template>

<script>
export default {
  name: 'Blog',

  layout: 'admin',

  async asyncData({ $axios }) {
    const posts = await $axios.$get('/api/v1/post')
    return {
      posts
    }
  }
}
</script>

<style scoped lang="scss"></style>
