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

module.exports.getAll = async (req, res) => {}

module.exports.getById = async (req, res) => {}

module.exports.update = async (req, res) => {}

module.exports.remove = async (req, res) => {}
