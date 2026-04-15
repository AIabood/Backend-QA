const { readData, writeData } = require('../utils/fileHandler');

exports.addProduct = (req, res) => {
    const data = readData();
    const { name, price, stock } = req.body;

    if (!name || price === undefined || stock === undefined) {
        return res.status(400).json({ error: 'Name, price, and stock are required' });
    }

    if (price <= 0) {
        return res.status(400).json({ error: 'Price must be greater than 0' });
    }

    if (stock < 0) {
        return res.status(400).json({ error: 'Stock must be 0 or greater' });
    }

    const newProduct = {
        id: Date.now().toString(),
        name,
        price,
        stock
    };

    data.products.push(newProduct);
    writeData(data);

    res.status(201).json(newProduct);
};

exports.getAllProducts = (req, res) => {
    const data = readData();
    res.status(200).json(data.products);
};

exports.updateProduct = (req, res) => {
    const data = readData();
    const productId = req.params.id;
    const { name, price, stock } = req.body;

    const productIndex = data.products.findIndex(p => p.id === productId);
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Product not found' });
    }

    if (name) data.products[productIndex].name = name;
    if (price !== undefined) data.products[productIndex].price = price;
    if (stock !== undefined) data.products[productIndex].stock = stock;

    writeData(data);
    res.status(200).json(data.products[productIndex]);
};

exports.deleteProduct = (req, res) => {
    const data = readData();
    const productId = req.params.id;

    // Bug 3: Return success even when deleting a non-existing product
    // We intentionally don't check if the product exists before "deleting" it
    const newProducts = data.products.filter(p => p.id !== productId);
    
    data.products = newProducts;
    writeData(data);

    // Will always return 200 OK even if no product was actually removed
    res.status(200).json({ message: 'Product deleted successfully' });
};
