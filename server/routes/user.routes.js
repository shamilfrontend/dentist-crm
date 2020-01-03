const { Router } = require('express')
const { check } = require('express-validator')
const { getAll, create, login } = require('../controllers/user.controller')

const router = Router()

const createUserValidators = [
  check('email', 'Некорректный email').isEmail(),
  check('password', 'Минимальная длина пароля 6 символов').isLength({
    min: 6
  })
]
const loginValidators = [
  check('email', 'Введите корректный email')
    .normalizeEmail()
    .isEmail(),
  check('password', 'Введите пароль').exists()
]

router.get('/', getAll)
// /api/v1/user/create
router.post('/create', createUserValidators, create)
// /api/v1/user/login
router.post('/login', loginValidators, login)

module.exports = router
