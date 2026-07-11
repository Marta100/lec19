require('dotenv').config();
const express = require('express');
const connectToMongoDB = require('./config/connectToMongoDB');
const ProductModel = require('./models/product.model');

const app = express();
const port = 3000;

app.use(express.json());
connectToMongoDB();

app.get('/', (req, res) => {
    res.json('Hello, World!');
});

// 1. GET: ყველა პროდუქტის წამოღება პაგინაციით
app.get('/products', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const products = await ProductModel.find().skip(skip).limit(limit);
        const totalProducts = await ProductModel.countDocuments();

        res.json({
            message: 'Products fetched successfully',
            currentPage: page,
            totalPages: Math.ceil(totalProducts / limit),
            totalItems: totalProducts,
            data: products
        });
    } catch (error) {
        res.json({ message: 'Error fetching products', error: error.message });
    }
});

// 2. POST: პროდუქტის შექმნა ვალიდაციით
app.post('/products', async (req, res) => {
    const { name, price, category, description } = req.body;

    if (!name || typeof name !== 'string' || !price || !category) {
        return res.json({ message: 'name (string), price and category are required fields' });
    }

    if (price < 2 || price > 4000) {
        return res.json({ message: 'price must be between 2 and 4000' });
    }

    try {
        const createProduct = await ProductModel.create({ name, price, category, description });
        res.json({ message: 'created successfully', data: createProduct });
    } catch (error) {
        res.json({ message: 'error creating product', error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});