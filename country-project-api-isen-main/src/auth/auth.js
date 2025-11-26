const jwt = require('jsonwebtoken')
const privateKey = require('./private_key')

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader) return res.status(401).json({ message: 'No token provided' })

  if (!authHeader.startsWith('Bearer '))
    return res.status(401).json({ message: 'Bad authorization format' })

  const token = authHeader.split(' ')[1]

  jwt.verify(token, privateKey, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' })

    req.userId = decoded.userId
    next()
  })
}
