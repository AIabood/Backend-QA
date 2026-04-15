const { readData, writeData } = require('../utils/fileHandler');

exports.createOrder = (req, res) => {
    const data = readData();
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId || !quantity) {
        return res.status(400).json({ error: 'User ID, Product ID, and quantity are required' });
    }

    if (quantity <= 0) {
        return res.status(400).json({ error: 'Quantity must be greater than 0' });
    }

    // Verify user exists
    /*Title: User not found when using numeric ID
    
    Steps:
    1. Send POST /orders with userId as number
    2. User exists in database
    
    Expected:
    User is found
    
    Actual:
    User not found
    
    Reason:
    Type mismatch between string and number */
    const user = data.users.find(u => u.id == userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    // Verify product exists and we have enough stock
    const product = data.products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    if (product.stock < quantity) {
        return res.status(400).json({ error: 'Not enough stock available' });
    }

    const newOrder = {
        id: Date.now().toString(),
        userId,
        productId,
        quantity
    };

    data.orders.push(newOrder);

    // Bug 2: Do not properly reduce stock after order
    // Intentionally skipped: product.stock -= quantity;

    writeData(data);

    res.status(201).json(newOrder);
};

exports.getAllOrders = (req, res) => {
    const data = readData();
    res.status(200).json(data.orders);
};
