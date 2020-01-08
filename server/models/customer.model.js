const { model, Schema } = require('mongoose')
const config = require('config')

const teethIDs = config.get('teethIDs')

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
    default: 'user-avatar.png'
  },
  teeth: {
    type: String,
    default: JSON.stringify(
      teethIDs.map((item) => ({
        id: item,
        isDeleted: false,
        text: ''
      }))
    )
  },
  visits: [
    {
      type: Schema.Types.ObjectId,
      ref: 'visits'
    }
  ],
  xRayImages: [
    {
      type: Schema.Types.ObjectId,
      ref: 'xRayImages'
    }
  ]
})

module.exports = model('customers', customerSchema)
