const path = require('path')
const multer = require('multer')
const dateFns = require('date-fns')

const fileFilter = (req, file, callback) => {
  callback(null, ['image/png', 'image/jpeg'].includes(file.mimetype))
}

const storage = multer.diskStorage({
  destination(req, file, callback) {
    callback(null, path.resolve(__dirname, '../../', 'static/upload'))
  },

  filename(req, file, callback) {
    const dateFormat = dateFns.format('DDMMYYYY-HHmmss_SSS')
    const fileName = `${dateFormat}_${file.originalname}`
    callback(null, fileName)
  }
})

module.exports = multer({
  fileFilter,
  storage,
  limits: {
    fileSize: 1024 * 1024 * 5
  }
})
