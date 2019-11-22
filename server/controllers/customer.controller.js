const Customer = require('../models/customer.model')

const baseUrl =
  'https://sun9-61.userapi.com/c857128/v857128499/58213/Su6P0fsSSB4.jpg?ava=1'

module.exports.create = async (req, res) => {
  const newCustomer = new Customer({
    name: req.body.name,
    phone: req.body.phone,
    imageUrl: req.body.imageUrl || baseUrl
  })

  try {
    await newCustomer.save()
    res.status(201).json(newCustomer)
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports.getAll = async (req, res) => {
  try {
    const customers = await Customer.find()
    res.status(200).json(customers)
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports.getById = async (req, res) => {
  try {
    // eslint-disable-next-line handle-callback-err
    await Customer.findById(req.params.id).exec((error, customer) => {
      res.status(200).json(customer)
    })
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports.update = async (req, res) => {
  const $set = {
    name: req.params.name
  }

  try {
    const customer = await Customer.findOneAndUpdate(
      { _id: req.params.id },
      { $set },
      { new: true }
    )
    res.status(200).json(customer)
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports.remove = async (req, res) => {
  try {
    await Customer.deleteOne({
      _id: req.params.id
    })
    res.json({
      message: 'Успешно удалено'
    })
  } catch (e) {
    res.status(500).json(e)
  }
}
