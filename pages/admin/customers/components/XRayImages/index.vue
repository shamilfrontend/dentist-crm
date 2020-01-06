<template>
  <div class="x-ray">
    <div class="x-ray__add mb-3">
      <v-btn @click="handleAddImagesClick" :loading="isLoading" color="primary">
        Добавить снимок
      </v-btn>
      <input
        ref="xRayFileInput"
        @change="handleFileChange"
        type="file"
        accept=".png, .jpg, .jpeg"
        hidden
      />
    </div>

    <v-row>
      <v-col cols="12">
        <div class="x-ray__photos">
          <div
            v-for="(item, _id) in customer.xRayImages"
            :key="_id"
            @click="index = _id"
          >
            <img :src="item.imageUrl" class="x-ray__photo" alt="image" />
          </div>
        </div>

        <light-gallery
          :images="galleryImages"
          :index="index"
          :disable-scroll="true"
          @close="index = null"
        />
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'XRayImages',

  props: {
    customer: {
      type: Object,
      default: () => ({})
    }
  },

  data: () => ({
    isLoading: false,
    index: null
  }),

  computed: {
    galleryImages() {
      return this.customer.xRayImages.map((item, index) => ({
        title: `Снимок № ${index + 1}`,
        url: item.imageUrl
      }))
    }
  },

  methods: {
    handleAddImagesClick() {
      this.$refs.xRayFileInput.click()
    },

    handleFileChange(event) {
      const reader = new FileReader()
      const [file] = event.target.files
      reader.readAsDataURL(file)

      if (file) {
        reader.addEventListener('load', (eventReader) => {
          this.uploadImages(eventReader.target.result)
        })

        event.target.value = ''
      }
    },

    async uploadImages(image) {
      try {
        this.isLoading = true
        const xRayImages = await this.$axios.$post(`/api/v1/xrayupload`, {
          imageUrl: image,
          customerId: this.customer._id
        })

        this.$emit('after-add-images', xRayImages)

        this.$notify({
          group: 'admin',
          type: 'success',
          text: 'Снимок успешно добавлен'
        })
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: 'Ошибки при добавлении снимков'
        })
      }
      this.isLoading = false
    }
  }
}
</script>

<style lang="scss" scoped>
.x-ray {
  .v-input {
    margin-top: 0;
    padding-top: 0;
  }

  &__photos {
    columns: 3;
    column-gap: 20px;
    list-style-type: none;
    margin-top: 0;
    margin-bottom: 0;
    padding-left: 0;
  }

  &__photo {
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
