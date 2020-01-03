const express = require('express')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')
const config = require('config')

// routes
const authRoutes = require('./routes/user.routes')
const customerRoutes = require('./routes/customer.routes')
const postRoutes = require('./routes/post.routes')

// init app
const app = express()

// http body settings
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

// router init
app.use('/api/v1/user', authRoutes)
app.use('/api/v1/customer', customerRoutes)
app.use('/api/v1/post', postRoutes)

// DB connect
mongoose
  .connect(config.get('mongoUrl'), {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true
  })
  .then(() => {
    console.log('Database connected!')
  })
  .catch((error) => console.error(error))

module.exports = app
