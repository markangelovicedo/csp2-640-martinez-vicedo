const Cart = require("../models/Cart");

const { errorHandler } = require('../auth');

module.exports.retrieveCart = (req, res) => {
	return Cart.findOne({ userId: req.user.id })
	.then(cart => {
		if (!cart) {
			return res.status(404).send({ message: 'No cart found'})
		} else {
			return res.status(200).send(cart)
		}
	})
	.catch(error => errorHandler(error, req, res))
}
