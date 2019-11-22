const { Router } = require('express')
const router = Router()

const controller = require('../controllers/customer.controller')

router.post('/', controller.create)
router.get('/', controller.getAll)
router.get('/:id', controller.getById)

module.exports = router
