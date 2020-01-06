const { Router } = require('express')
const {
  create,
  getAll,
  getById,
  update,
  remove
} = require('../controllers/customer.controller')
const upload = require('../middleware/upload')

const router = Router()

router.post('/', create)
router.get('/', getAll)
router.get('/:id', getById)
router.put('/:id', upload.array('xRayImages'), update)
router.delete('/:id', remove)

module.exports = router
