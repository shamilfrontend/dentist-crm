<template>
  <div class="x-ray">
    <v-row>
      <v-col cols="9">
        <v-file-input multiple label="Добавить снимок" />
      </v-col>
      <v-col cols="3">
        <v-btn color="primary">Добавить</v-btn>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <LightGallery
          :images="photos"
          :index="index"
          :disable-scroll="true"
          @close="index = null"
        />
        <ul class="x-ray__photos">
          <li
            v-for="(imagePath, thumbIndex) in photos"
            :key="thumbIndex"
            @click="index = thumbIndex"
          >
            <img :src="imagePath.url" class="x-ray__image" alt="image" />
          </li>
        </ul>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'XRayPictures',

  props: {
    photos: {
      type: Array,
      default: () => [
        {
          url: '/rentgen/1.jpg'
        },
        {
          url: '/rentgen/2.jpg'
        },
        {
          url: '/rentgen/3.jpg'
        },
        {
          url: '/rentgen/4.jpg'
        },
        {
          url: '/rentgen/5.jpg'
        },
        {
          url: '/rentgen/6.jpg'
        }
      ]
    }
  },

  data: () => ({
    index: null
  })
}
</script>

<style lang="scss" scoped>
.x-ray {
  &__photos {
    columns: 3;
    column-gap: 20px;
    list-style-type: none;
    margin-top: 0;
    margin-bottom: 0;
    padding-left: 0;
  }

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
