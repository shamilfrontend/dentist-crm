const XRayImages = require('../models/xRayImages.model')
const Customer = require('../models/customer.model')

const create = async (req, res) => {
  const { imageUrl, customerId } = req.body

  console.log('req.body', req.body)

  try {
    const xRayImages = new XRayImages({
      imageUrl,
      customerId
    })

    await xRayImages.save()

    const customer = await Customer.findById(customerId)
    customer.xRayImages.push(xRayImages._id)
    await customer.save()

    res.status(201).json(xRayImages)
  } catch (e) {
    res.status(500).json(e)
  }
}

module.exports = { create }
