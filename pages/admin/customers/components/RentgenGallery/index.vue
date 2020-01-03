<template>
  <div class="rentgen-gallery">
    <LightGallery
      :images="images"
      :index="index"
      :disable-scroll="true"
      @close="index = null"
    />
    <ul class="photo-list">
      <li
        v-for="(imagePath, thumbIndex) in photos"
        :key="thumbIndex"
        @click="index = thumbIndex"
      >
        <img :src="imagePath.url" class="photo-list__image" alt="image" />
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'RentgenGallery',

  props: {
    photos: {
      type: Array,
      default: () => []
    }
  },

  data() {
    return {
      index: null
    }
  }
}
</script>

<style lang="scss" scoped>
.photo-list {
  columns: 3;
  column-gap: 20px;
  list-style-type: none;
  margin-top: 0;
  margin-bottom: 0;
  padding-left: 0;

  &__image {
    display: block;
    margin-bottom: 10px;
    cursor: pointer;
    transition: all 0.3s linear;

    &:hover {
      transform: scale(1.01);
      position: relative;
      z-index: 2;
      box-shadow: 0 2px 20px 2px rgba(0, 0, 0, 0.45);
    }
  }
}
</style>
