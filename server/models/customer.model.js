const { model, Schema } = require('mongoose')

const customerSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  avatar: {
    type: String,
    default: '/user-avatar.png'
  },
  teeth: {
    type: Array,
    default: [
      {
        id: 18,
        active: false,
        text: ''
      },
      {
        id: 17,
        active: false,
        text: ''
      },
      {
        id: 16,
        active: false,
        text: ''
      },
      {
        id: 15,
        active: false,
        text: ''
      },
      {
        id: 14,
        active: false,
        text: ''
      },
      {
        id: 13,
        active: false,
        text: ''
      },
      {
        id: 12,
        active: false,
        text: ''
      },
      {
        id: 11,
        active: false,
        text: ''
      },
      {
        id: 21,
        active: false,
        text: ''
      },
      {
        id: 22,
        active: false,
        text: ''
      },
      {
        id: 23,
        active: false,
        text: ''
      },
      {
        id: 24,
        active: false,
        text: ''
      },
      {
        id: 25,
        active: false,
        text: ''
      },
      {
        id: 26,
        active: false,
        text: ''
      },
      {
        id: 27,
        active: false,
        text: ''
      },
      {
        id: 28,
        active: false,
        text: ''
      },

      {
        id: 48,
        active: false,
        text: ''
      },
      {
        id: 47,
        active: false,
        text: ''
      },
      {
        id: 46,
        active: false,
        text: ''
      },
      {
        id: 45,
        active: false,
        text: ''
      },
      {
        id: 44,
        active: false,
        text: ''
      },
      {
        id: 43,
        active: false,
        text: ''
      },
      {
        id: 42,
        active: false,
        text: ''
      },
      {
        id: 41,
        active: false,
        text: ''
      },
      {
        id: 31,
        active: false,
        text: ''
      },
      {
        id: 32,
        active: false,
        text: ''
      },
      {
        id: 33,
        active: false,
        text: ''
      },
      {
        id: 34,
        active: false,
        text: ''
      },
      {
        id: 35,
        active: false,
        text: ''
      },
      {
        id: 36,
        active: false,
        text: ''
      },
      {
        id: 37,
        active: false,
        text: ''
      },
      {
        id: 38,
        active: false,
        text: ''
      }
    ]
  },
  visits: [
    {
      type: Schema.Types.ObjectId,
      ref: 'visits'
    }
  ]
})

module.exports = model('customers', customerSchema)
