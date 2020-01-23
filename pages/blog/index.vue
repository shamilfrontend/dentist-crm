<template>
  <div class="blog-page">
    <h1 class="blog-page__title">Блог</h1>

    <div class="blog-page__content">
      <ul class="blog-list">
        <li v-for="post in posts" :key="post._id" class="blog-item">
          <img :src="post.imageUrl" alt="img" class="blog-item__image" />
          <h2 class="blog-item__title">{{ post.title }}</h2>
          <button @click="handleOpenPostClick(post._id)" class="blog-item__btn">
            Читать
          </button>
        </li>
      </ul>

      <div class="blog-page__sidebar">Sidebar</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BlogPage',

  async asyncData({ $axios }) {
    const posts = await $axios.$get('/api/v1/post')
    return {
      posts
    }
  },

  methods: {
    handleOpenPostClick(id) {
      this.$router.push(`/blog/${id}`)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../../assets/styles/mixins/list-style-clear.scss';

$margin-bottom: 12px;

.blog-page {
  &__content {
    display: flex;
    align-items: stretch;
  }

  &__sidebar {
    flex-basis: 300px;
    background-color: #eeeeee;
  }
}

.blog-list {
  @include list-style-clear;
  flex-basis: calc(100% - 350px);
  margin-right: 20px;
}

.blog-item {
  margin-bottom: 50px;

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

  &__btn {
    background-color: #00b0eb;
    border-color: #00b0eb;
    font-weight: 700;
    text-transform: uppercase;
    width: 160px;
    height: 41px;
    line-height: 40px;
    font-size: 22px;
    padding: 0;
    margin-left: 5px;
    transition: background-color 0.3s;
    color: #fff;

    &:hover {
      border-color: #47d1ff;
      background-color: #47d1ff;
    }
  }
}
</style>
