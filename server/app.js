const express = require('express')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')
const config = require('config')

// routes
const authRoutes = require('./routes/user.routes')
const customerRoutes = require('./routes/customer.routes')
const postRoutes = require('./routes/post.routes')
const visitsRoutes = require('./routes/visits.routes')
const xRayImagesRoutes = require('./routes/xRayImages.routes')

// init app
const app = express()

// http body settings
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }))
app.use(bodyParser.json({ limit: '50mb' }))

// router init
app.use('/api/v1/user', authRoutes)
app.use('/api/v1/customer', customerRoutes)
app.use('/api/v1/post', postRoutes)
app.use('/api/v1/visits', visitsRoutes)
app.use('/api/v1/xrayupload', xRayImagesRoutes)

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
