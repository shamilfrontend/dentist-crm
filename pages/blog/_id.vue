<template>
  <div class="blog-post">
    <img :src="post.imageUrl" alt="img" class="blog-post__image" />
    <h2 class="blog-post__title">{{ post.title }}</h2>
    <div v-html="post.text" class="blog-post__text" />
  </div>
</template>

<script>
export default {
  name: 'BlogPostPage',

  async asyncData({ $axios, params }) {
    const post = await $axios.$get(`/api/v1/post/${params.id}`)
    return {
      post
    }
  }
}
</script>

<style lang="scss" scoped>
$margin-bottom: 20px;

.blog-post {
  &__image {
    display: block;
    width: 100%;
    margin-bottom: $margin-bottom;
  }

  &__title {
    font-size: 24px;
    line-height: 30px;
    margin-top: 0;
    margin-bottom: $margin-bottom;
    text-transform: uppercase;
  }

  &__text {
    margin-top: 0;
    margin-bottom: $margin-bottom;
  }
}
</style>
