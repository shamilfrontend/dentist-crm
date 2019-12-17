const { model, Schema } = require('mongoose')

// создаем модель блога
const postSchema = new Schema({
  imageUrl: {
    type: String,
    default: 'https://evgeniypopov.com/wp-content/uploads/new_hardware.jpg'
  },
  title: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  }
})

module.exports = model('post', postSchema)
