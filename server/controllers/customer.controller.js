const Customer = require('../models/customer.model')

module.exports.create = async (req, res) => {
  const newCustomer = new Customer({
    name: `Customer_${Date.now()}`,
    phone: '89250492607',
    imageUrl:
      'https://sun9-61.userapi.com/c857128/v857128499/58213/Su6P0fsSSB4.jpg?ava=1'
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

module.exports.update = async (req, res) => {}

module.exports.remove = async (req, res) => {}
