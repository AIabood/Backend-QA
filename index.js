const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);app.use('/orders', orderRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});