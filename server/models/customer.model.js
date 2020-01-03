const { model, Schema } = require('mongoose')

const customerSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  }
})

module.exports = model('customers', customerSchema)
