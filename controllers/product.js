const Product = require("../models/Product");

const { errorHandler } = require('../auth');


//[SECTION] Create a product
module.exports.addProduct = (req, res) => {

    let newProduct = new Product({
        name : req.body.name,
        description : req.body.description,
        price : req.body.price
    });

    Product.findOne({name: req.body.name})
    .then(existingProduct => {

        if(existingProduct) {
            return res.status(409).send({ message: "Product already exists"});
        } else {

            return newProduct.save()
            .then(result => {
                res.status(201).send({
                    success: true,
                    message: "Product added successfully",
                    result: result
                })
            })
            .catch(error => {
                errorHandler(error, req, res)
            })
        }
    })
    .catch(error => {
        errorHandler(error, req, res)
    });
}; 


//[SECTION] Retrieve all products
module.exports.getAllProducts = (req, res) => {

    return Product.find({})
    .then(result => {

        if(result.length > 0) {

            res.status(200).send(result)

        } else {

            return res.status(404).send({ message: 'No products found'});
        }

    })
    .catch(error => errorHandler(error, req, res));

};


//[SECTION] Retrieve all active products
module.exports.getAllActive = (req, res) => {

    Product.find({ isActive: true })

    .then(result => {

        if (result.length > 0) {

            res.status(200).send(result)

        } else {

            return res.status(404).send({ message: 'No products found' });

        }
    })

    .catch(error => errorHandler(error, req, res));

};


//[SECTION] Retrieve a specific product
module.exports.getProduct = (req, res) => {

    Product.findById(req.params.productId)
    .then(product => {

        if (product) {

            res.status(200).send(product);

        } else {

            return res.status(404).send({ message: 'Product not found' });

        }
    })
    .catch(error => errorHandler(error, req, res));

};

module.exports.updateProduct = (req, res) => {

    let updatedProduct = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price
    }

    return Product.findByIdAndUpdate(req.params.productId, updatedProduct)
    .then(product => {

        if (product) {
            res.status(200).send({
                success: true,
                message: 'Product updated successfully'
            });
        } else {
            res.status(404).send({ message: 'Product not found'});
        }

    })
    .catch(error => errorHandler(error, req, res));
}

module.exports.archiveProduct = (req, res) => {

    let updateActiveField = {
        isActive: false
    };

    return Product.findByIdAndUpdate(req.params.productId, updateActiveField)
    .then(product => {
        if (product) {
            if (!product.isActive) {
                return res.status(200).send({
                    message: 'Product already archived',
                    product: product
                })
            }
            return res.status(200).send({
                success: true,
                message: 'Product archived successfully'
            });
        } else {
            return res.status(404).send({ message: 'Product not found'})
        }
    })
    .catch(error => errorHandler(error, req, res));
}

module.exports.activateProduct = (req, res) => {

    let updateActiveField = {
        isActive: true,
    };

    return Product.findByIdAndUpdate(req.params.productId, updateActiveField)
    .then(product => {

        if (product) {

            if(product.isActive) {
                return res.status(200).send({
                    message: 'Product already activated',
                    product: product
                })
            }
            return res.status(200).send({
                success: true,
                message: 'Product activated successfully'
            })
        } else {
            res.status(404).send({ message: "Product not found"})
        } 

    })
    .catch(error => errorHandler(error, req, res))

}

module.exports.searchByPrice = (req, res) => {
    const minPrice = req.body.minPrice;
    const maxPrice = req.body.maxPrice;

    const filter = {
        price: {}
    };

    if(minPrice !== undefined) {
            filter.price.$gte = minPrice
        }

    if(maxPrice !== undefined) {
        filter.price.$lte = maxPrice
    }

    return Product.find(filter)
    .then(product => {
        return res.status(200).send(product)
        
    })
    .catch(error => errorHandler(error, req, res))
}

// [SECTION] Search Products By Name
module.exports.searchProductsByName = (req, res) => {

    let productName = req.query.name;

    if(!productName) {

        return res.status(400).send({
            message: 'Product name is required'
        });

    } else {

        // Search products using their names
        return Product.find({
            name: { $regex: productName, $options: 'i' },
            isActive: true
        })
        .then(result => {

            if(result.length > 0) {

                return res.status(200).send(result);

            } else {

                return res.status(404).send({
                    message: 'No products found'
                });

            }

        })
        .catch(error => errorHandler(error, req, res));

    }

};
