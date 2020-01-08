const { Router } = require('express')
const { create } = require('../controllers/xRayImages.controller')
// const upload = require('../middleware/upload')
// upload.single('imageUrl')
const router = Router()

router.post('/', create)

module.exports = router
