<template>
  <div class="admin-page">
    <v-container fluid>
      <v-row>
        <v-col>
          <h1 class="admin-page__title">Блог</h1>
        </v-col>
      </v-row>
      <v-row>
        <v-col>
          <nuxt-link to="/admin/blog/create">
            <v-btn>
              Создать
            </v-btn>
          </nuxt-link>

          <table v-if="isPostsExist" class="blog-list" :width="'100%'">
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

          <p v-else>Список постов пуст</p>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'AdminBlogPage',

  layout: 'admin',

  computed: {
    isPostsExist() {
      return Boolean(this.posts.length)
    }
  },

  async asyncData({ $axios }) {
    const posts = await $axios.$get('/api/v1/post')
    return {
      posts
    }
  }
}
</script>

<style scoped lang="scss"></style>
