const { model, Schema } = require('mongoose')

const visitHistorySchema = new Schema({
  date: {
    type: Date,
    default: Date.now
  },
  customerId: {
    type: Schema.Types.ObjectId,
    ref: 'customers'
  }
})

module.exports = model('visits', visitHistorySchema)
