<template>
  <div class="admin-page">
    <h1 class="admin-page__title">Создание статьи</h1>

    <v-text-field v-model.trim="form.title" placeholder="Заголовок статьи" />
    <!-- Вот сюда встроим наш редактор кода  -->
    <tiptap-vuetify v-model="form.text" :extensions="extensions" />
    <!-- Вот сюда встроим наш редактор кода end  -->

    <div class="post-buttons">
      <v-btn @click="handleCreatePostClick">
        Создать статью
      </v-btn>
      <nuxt-link to="/admin/blog">
        <v-btn>
          Вернуться в блог
        </v-btn>
      </nuxt-link>
    </div>
  </div>
</template>

<script>
import {
  // component
  TiptapVuetify,
  // extensions
  Heading,
  Bold,
  Italic,
  Strike,
  Underline,
  Code,
  Paragraph,
  BulletList,
  OrderedList,
  ListItem,
  Link,
  Blockquote,
  HardBreak,
  HorizontalRule,
  History,
  Image
} from 'tiptap-vuetify'

export default {
  name: 'CreatePostPage',

  layout: 'admin',

  components: {
    TiptapVuetify
  },

  data() {
    return {
      extensions: [
        History,
        Blockquote,
        Link,
        Underline,
        Strike,
        Italic,
        ListItem, // if you need to use a list (BulletList, OrderedList)
        BulletList,
        OrderedList,
        Image,
        [
          Heading,
          {
            // Options that fall into the tiptap's extension
            options: {
              levels: [1, 2, 3]
            }
          }
        ],
        Bold,
        Link,
        Code,
        HorizontalRule,
        Paragraph,
        HardBreak // line break on Shift + Ctrl + Enter
      ],
      form: {
        title: '',
        text: ''
      }
    }
  },

  methods: {
    handleCreatePostClick() {
      this.$axios.$post('/api/v1/post', this.form)
    }
  }
}
</script>

<style lang="scss" scoped></style>
