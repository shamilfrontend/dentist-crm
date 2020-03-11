<template>
  <v-simple-table>
    <template v-slot:default>
      <tr>
        <th class="text-left">ID Клиента</th>
        <th class="text-left">Имя</th>
        <th class="text-left">Телефон</th>
      </tr>
      <tr>
        <td :width="'33%'">{{ customer._id }}</td>
        <td :width="'33%'">{{ customer.name }}</td>
        <td :width="'33%'">{{ customer.phone }}</td>
      </tr>
    </template>
  </v-simple-table>
</template>

<script>
export default {
  name: 'MainInfo',

  props: {
    customer: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>
