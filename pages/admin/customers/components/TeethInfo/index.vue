<template>
  <div class="teeth">
    <div class="teeth__item">
      <div v-for="tooth in teethList" :key="tooth.id">
        <span class="teeth__number">{{ tooth.id }}</span>
        <v-btn
          @click="handleToothClick(tooth)"
          :color="displayToothColor(tooth)"
          icon
        >
          <v-icon>mdi-tooth</v-icon>
        </v-btn>
      </div>
    </div>

    <v-dialog v-if="isDialogShown" v-model="isDialogShown" width="420px">
      <v-card>
        <v-card-title class="blue darken-3 title">
          Информация о зубе &nbsp;<strong>№ {{ selectedTeeth.id }}</strong>
        </v-card-title>
        <v-container>
          <v-row class="mx-2">
            <v-col cols="12">
              <v-text-field
                :value="selectedTeeth.id"
                :disabled="true"
                type="text"
                label="Номе зуба"
              />
            </v-col>
            <v-col cols="12">
              <v-switch
                v-model="selectedTeeth.isDeleted"
                :label="
                  selectedTeeth.isDeleted ? 'Зуб удален' : 'Зуб не удален'
                "
                color="error"
              />
            </v-col>
            <v-col cols="12">
              <v-textarea v-model="selectedTeeth.text" label="Описание" />
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions class="button-group">
          <v-btn @click="isDialogShown = false" color="error">Закрыть</v-btn>
          <v-btn
            @click="handleApplyClick"
            :loading="isLoadingApply"
            color="primary"
          >
            Применить изменения
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'TeethInfo',

  props: {
    teethList: {
      type: Array,
      default: () => []
    },
    customerId: {
      type: String,
      default: ''
    },
    customerName: {
      type: String,
      default: ''
    },
    customerPhone: {
      type: String,
      default: ''
    }
  },

  data: () => ({
    isDialogShown: false,
    isLoadingApply: false,
    selectedTeeth: {}
  }),

  methods: {
    handleToothClick(item) {
      this.selectedTeeth = item
      this.isDialogShown = true
    },

    displayToothColor(toothData) {
      if (toothData.isDeleted) return '#dd2c00'
      if (toothData.text) return 'primary'
      return ''
    },

    async handleApplyClick() {
      this.isLoadingApply = true

      this.teethList.forEach((item) => {
        if (item.id === this.selectedTeeth.id) {
          item.text = this.selectedTeeth.text
        }
      })

      try {
        await this.$axios.$put(`/api/v1/customer/${this.customerId}`, {
          imageUrl: '/user-avatar.png',
          name: this.customerName,
          phone: this.customerPhone,
          teeth: JSON.stringify(this.teethList)
        })

        this.$notify({
          group: 'admin',
          type: 'success',
          text: 'Информация о зубе успешно обновлена'
        })
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: 'Ошибки при обновлении'
        })
      }
      this.isLoadingApply = false
      this.isDialogShown = false
    }
  }
}
</script>

<style lang="scss" scoped>
.teeth {
  margin-bottom: 10px;

  &__item {
    display: grid;
    grid-template-columns: repeat(16, 1fr);
    grid-row-gap: 10px;
    margin-top: 5px;
    text-align: center;
  }

  &__number {
    display: block;
    text-align: center;
  }

  &__button {
    &_active {
      .mdi-tooth::before {
        color: #1976d2;
      }
    }
  }

  &:last-of-type {
    margin-bottom: 0;
  }
}

.button-group {
  justify-content: center;
  padding: 0 10px 20px;
}

.title {
  justify-content: center;
  color: #ffffff;
}
</style>
