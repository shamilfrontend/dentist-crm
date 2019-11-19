const express = require('express')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')

// init app
const app = express()

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())

// routes
const authRoutes = require('./routes/auth.routes')

// router init
app.use('/api/v1/auth', authRoutes)

// DB connect
mongoose
  .connect(
    'mongodb://shamilfrontend:shamilfrontend123@ds029939.mlab.com:29939/dentist-stalsk-crm',
    {
      useNewUrlParser: true
    }
  )
  .then(() => {
    console.log('Database connected!')
  })
  .catch((error) => console.error(error))

module.exports = app
