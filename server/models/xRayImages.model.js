const { model, Schema } = require('mongoose')

const xRayImagesSchema = new Schema({
  imageUrl: {
    type: String,
    required: true
  },
  customerId: {
    type: Schema.Types.ObjectId,
    ref: 'customers'
  }
})

module.exports = model('xRayImages', xRayImagesSchema)
