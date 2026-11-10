const Order = require("../models/Order");

const { errorHandler } = require('../auth');

module.exports.getAllOrders = (req, res) => {
     return Order.find()
    .then(orders => {

        if(orders.length > 0) {

            return res.status(200).send(orders);

        } else {

            return res.status(404).send({
                message: 'No orders found'
            });

        }

    })
    .catch(error => errorHandler(error, req, res));

};
