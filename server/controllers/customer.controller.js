const Customer = require('../models/customer.model')

const create = async (req, res) => {
  const newCustomer = new Customer({
    name: req.body.name,
    phone: req.body.phone
  })

  try {
    await newCustomer.save()
    res.status(201).json(newCustomer)
  } catch (e) {
    res.status(500).json(e)
  }
}

const getAll = async (req, res) => {
  try {
    const customers = await Customer.find()
    res.status(200).json(customers)
  } catch (e) {
    res.status(500).json(e)
  }
}

const getById = async (req, res) => {
  try {
    // eslint-disable-next-line handle-callback-err
    await Customer.findById(req.params.id)
      .populate('visits')
      // eslint-disable-next-line handle-callback-err
      .exec((error, customer) => {
        res.status(200).json(customer)
      })
  } catch (e) {
    res.status(500).json(e)
  }
}

const update = async (req, res) => {
  const $set = {
    imageUrl: req.body.imageUrl,
    name: req.body.name,
    phone: req.body.phone,
    teeth: req.body.teeth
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

const remove = async (req, res) => {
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

module.exports = { create, getAll, getById, update, remove }
