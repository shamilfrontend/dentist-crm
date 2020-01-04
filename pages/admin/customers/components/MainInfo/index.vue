<template>
  <v-simple-table>
    <template v-slot:default>
      <tr>
        <th class="text-left">Имя</th>
        <th class="text-left">Телефон</th>
      </tr>
      <tr>
        <td>{{ name }}</td>
        <td>{{ phone }}</td>
      </tr>
    </template>
  </v-simple-table>
</template>

<script>
export default {
  name: 'MainInfo',

  props: {
    name: {
      type: String,
      default: ''
    },
    phone: {
      type: String,
      default: ''
    }
  }
}
</script>
