const Message = require('../models/Message')

// POST /api/contact
exports.createMessage = async (req, res) => {
  try {
    const { name, email, service, message } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Missing required fields' })
    }

    const saved = await Message.create({ name, email, service, message })

    console.log('New inquiry:', name, email, service)

    res.status(201).json({
      success: true,
      message: 'Inquiry received',
      id: saved._id,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ success: false, message: 'Server Error' })
  }
}
