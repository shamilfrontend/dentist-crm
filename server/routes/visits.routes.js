const { Router } = require('express')
const controller = require('../controllers/visits.controller')

const router = Router()

router.post('/', controller.create)

module.exports = router
