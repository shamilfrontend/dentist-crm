<template>
  <div class="visits-wrapper">
    <v-row>
      <v-col cols="8">
        <v-dialog
          ref="dialog"
          v-model="isDialogDate"
          :return-value.sync="date"
          persistent
          width="290px"
        >
          <template v-slot:activator="{ on }">
            <v-text-field
              v-model="date"
              v-on="on"
              :autocomplete="false"
              label="Выберите дату"
              outlined
              dense
            />
          </template>
          <v-date-picker v-model="date" scrollable>
            <v-spacer />
            <v-btn @click="isDialogDate = false" color="primary" text>
              Отмена
            </v-btn>
            <v-btn @click="$refs.dialog.save(date)" color="primary" text>
              Ок
            </v-btn>
          </v-date-picker>
        </v-dialog>
      </v-col>
      <v-col cols="4">
        <v-btn
          @click="handleVisitHistoryAdd"
          :disabled="!date"
          :loading="isLoading"
          color="primary"
          block
        >
          Добавить
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <ul class="visits">
          <li v-for="(item, index) in customer.visits" :key="index">
            Был(а) <strong>{{ item.date | date('date') }}</strong>
          </li>
        </ul>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'VisitHistory',

  props: {
    customer: {
      type: Object,
      default: () => ({})
    }
  },

  data: () => ({
    date: '',
    isLoading: false,
    isDialogDate: false
  }),

  methods: {
    async handleVisitHistoryAdd() {
      this.isLoading = true
      try {
        const visit = await this.$axios.$post('/api/v1/visits', {
          date: this.date,
          customerId: this.customer._id
        })

        this.$notify({
          group: 'admin',
          type: 'success',
          text: 'Посещение успешно добавлено'
        })

        this.$emit('after-add-visit', visit)
      } catch (e) {
        this.$notify({
          group: 'admin',
          type: 'error',
          text: 'Ошибка при добавлении посещения'
        })
      }

      this.date = ''
      this.isLoading = false
    }
  }
}
</script>

<style lang="scss" scoped>
.visits-wrapper {
  .v-input {
    margin-top: 0;
    padding-top: 0;
  }
}

.v-text-field__details {
  display: none;
}

.visits {
  li {
    margin-bottom: 10px;

    &:last-of-type {
      margin-bottom: 0;
    }
  }
}
</style>
