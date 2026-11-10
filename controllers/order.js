const Cart = require('../models/Cart');
const Order = require("../models/Order");

const { errorHandler } = require('../auth');

module.exports.checkoutOrder = (req, res) => {

	return Cart.findOne({ userId: req.user.id})
	.then(cart => {

		if(!cart || cart.cartItems.length === 0) {
			return res.status(400).send({
				message: "No Items to Checkout"
			})
		};

		return Order.create({
			userId: req.user.id,
			orderedProducts: cart.cartItems,
			totalPrice: cart.totalPrice
		})
		.then(order => {
			cart.cartItems = [];
			cart.totalPrice = 0;

			return cart.save()
			.then(() => {
				return res.status(201).send({
					message: "Ordered Successfully",
					order: order
				})
			})
		})

	})
	.catch(error => errorHandler(error, req, res))
}