const { Router } = require('express')
const router = Router()

const controller = require('../controllers/post.controller')

router.get('/', controller.getAll)
router.post('/', controller.create)
router.get('/:id', controller.getById)

module.exports = router
