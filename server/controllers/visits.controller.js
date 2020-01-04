const Visits = require('../models/visits.model')
const Customer = require('../models/customer.model')

module.exports.create = async (req, res) => {
  const { date, customerId } = req.body
  try {
    const visits = new Visits({
      date,
      customerId
    })

    await visits.save()

    const customer = await Customer.findById(customerId)
    customer.visits.push(visits._id)
    await customer.save()

    res.status(201).json(visits)
  } catch (e) {
    res.status(500).json(e)
  }
}
