const Cart = require("../models/Cart");
const Product = require("../models/Product");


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


// [SECTION] Add to Cart
module.exports.addToCart = (req, res) => {

    let productId = req.body.productId;
    let quantity = Number(req.body.quantity);

    // Checks if the product ID and quantity are valid
    if(!productId || !Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).send({
            message: 'Invalid product ID or quantity'
        });
    }

    // Find the product
    return Product.findById(productId)
    .then(product => {

        if(!product) {

            return res.status(404).send({
                message: 'Product not found'
            });

        } else {

            // Calculate the subtotal
            let subtotal = product.price * quantity;

            // Find the cart of the logged in user
            return Cart.findOne({ userId: req.user.id })
            .then(cart => {

                if(!cart) {

                    // Create a new cart if the user has no existing cart
                    let newCart = new Cart({
                        userId: req.user.id,
                        cartItems: [{
                            productId: productId,
                            quantity: quantity,
                            subtotal: subtotal
                        }],
                        totalPrice: subtotal
                    });

                    // Save the new cart
                    return newCart.save()
                    .then(result => {
                        return res.status(201).send({
                            success: true,
                            message: 'Cart created successfully',
                            cart: result
                        });
                    })
                    .catch(error => errorHandler(error, req, res));

                } else {

                    // Check if the product already exists in the cart
                    let itemIndex = cart.cartItems.findIndex(
                        item => item.productId.toString() === productId
                    );

                    if(itemIndex !== -1) {

                        // Update existing product quantity and subtotal
                        cart.cartItems[itemIndex].quantity = quantity;
                        cart.cartItems[itemIndex].subtotal = subtotal;

                    } else {

                        // Add new product to cart
                        cart.cartItems.push({
                            productId: productId,
                            quantity: quantity,
                            subtotal: subtotal
                        });

                    }

                    // Update the total price
                    cart.totalPrice = cart.cartItems.reduce(
                        (total, item) => total + item.subtotal, 0
                    );

                    // Save the updated cart
                    return cart.save()
                    .then(result => {
                        return res.status(200).send({
                            success: true,
                            message: 'Product added to cart successfully',
                            cart: result
                        });
                    })
                    .catch(error => errorHandler(error, req, res));

                }

            })
            .catch(error => errorHandler(error, req, res));

        }

    })
    .catch(error => errorHandler(error, req, res));


};



//[SECTION] Update Cart Quantity
module.exports.updateCartQuantity = (req, res) => {

    let productId = req.body.productId;
    let quantity = Number(req.body.quantity);

    // Checks if the productID and quantity is valid
    if(!productId || !Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).send({
            message: 'Invalid product ID or quantity'
        });
    }

    // Find the cart of the logged in user
    return Cart.findOne({ userId: req.user.id })
    .then(cart => {

        if(!cart) {

            return res.status(404).send({
                message: 'Cart not found'
            });

        } else {

            // Check if the product exists in the cartItems array
            let itemIndex = cart.cartItems.findIndex(
                item => item.productId.toString() === productId
            );

            if(itemIndex === -1) {

                return res.status(404).send({
                    message: 'Item not found in cart'
                });

            } else {

                // Find the product to get its price
                return Product.findById(productId)
                .then(product => {

                    if(!product) {

                        return res.status(404).send({
                            message: 'Product not found'
                        });

                    } else {

                        // Update the quantity and subtotal
                        cart.cartItems[itemIndex].quantity = quantity;
                        cart.cartItems[itemIndex].subtotal = product.price * quantity;

                        // Update the total price
                        cart.totalPrice = cart.cartItems.reduce(
                            (total, item) => total + item.subtotal, 0
                        );

                        // Save the updated cart
                        return cart.save()
                        .then(result => {
                            return res.status(200).send({
                                success: true,
                                message: 'Cart quantity updated successfully',
                                cart: result
                            });
                        })
                        .catch(error => errorHandler(error, req, res));

                    }

                })
                .catch(error => errorHandler(error, req, res));

            }

        }

    })
    .catch(error => errorHandler(error, req, res));

};

module.exports.clearCart = (req, res) => {

    return Cart.findOne({ userId: req.user.id})
    .then(cart => {
        if(!cart) {
            return res.status(404).send({ message: "Cart not found"});
        }
        cart.cartItems = [];
        cart.totalPrice = 0;

        return cart.save()
        .then(cart => {
            return res.status(200).send({
                message: "Cart cleared successfully",
                cart: cart
            })
        })
    })
    .catch(error => errorHandler(error, req, res))
}

// [SECTION] Remove Item From Cart
module.exports.removeFromCart = (req, res) => {

    let productId = req.params.productId;

    // Find the cart of the logged in user
    return Cart.findOne({ userId: req.user.id })
    .then(cart => {

        if(!cart) {

            return res.status(404).send({
                message: 'Cart not found'
            });

        } else {

            // Check if the product exists in the cart
            let itemIndex = cart.cartItems.findIndex(
                item => item.productId.toString() === productId
            );

            if(itemIndex === -1) {

                return res.status(404).send({
                    message: 'Item not found in cart'
                });

            } else {

                // Remove the product from the cart
                cart.cartItems.splice(itemIndex, 1);

                // Update the total price
                cart.totalPrice = cart.cartItems.reduce(
                    (total, item) => total + item.subtotal, 0
                );

                // Save the updated cart
                return cart.save()
                .then(result => {
                    return res.status(200).send({
                        success: true,
                        message: 'Item removed from cart successfully',
                        cart: result
                    });
                })
                .catch(error => errorHandler(error, req, res));

            }

        }

    })
    .catch(error => errorHandler(error, req, res));

};
