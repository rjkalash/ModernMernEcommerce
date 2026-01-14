import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import Product from '../models/Product';
import logger from '../utils/logger';

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
import NodeCache from 'node-cache';
const cache = new NodeCache({ stdTTL: 60 }); // Cache for 60 seconds

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req: Request, res: Response) => {
    const pageSize = Number(req.query.pageSize) || 12;
    const page = Number(req.query.pageNumber) || 1;

    // Build Query
    const query: any = {};

    // 1. Keyword Search
    if (req.query.keyword) {
        query.name = { $regex: req.query.keyword, $options: 'i' };
    }

    // 2. Category Filter
    if (req.query.category && req.query.category !== 'All') {
        const categories = (req.query.category as string).split(',');
        query.category = { $in: categories.map(c => new RegExp(c, 'i')) };
    }

    // 3. Price Filter
    if (req.query.minPrice || req.query.maxPrice) {
        query.price = {};
        if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
        if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }

    // 4. Sorting
    let sortOption: any = { createdAt: -1 }; // Default: Newest first (Featured/Latest)

    switch (req.query.sort) {
        case 'price-asc':
            sortOption = { price: 1 };
            break;
        case 'price-desc':
            sortOption = { price: -1 };
            break;
        case 'name-asc':
            sortOption = { name: 1 };
            break;
        case 'rating': // Highest rating first
            sortOption = { rating: -1 };
            break;
        default:
            sortOption = { createdAt: -1 };
    }

    const cacheKey = `products-${JSON.stringify(req.query)}`;
    const cachedData = cache.get(cacheKey);

    if (cachedData) {
        logger.info(`Cache Hit for ${cacheKey}`);
        res.json(cachedData);
        return;
    }

    logger.info(`Cache Miss for ${cacheKey} - fetching from DB`);

    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
        .sort(sortOption)
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    const response = { products, page, pages: Math.ceil(count / pageSize) };
    cache.set(cacheKey, response);

    res.json(response);
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req: Request, res: Response) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await Product.deleteOne({ _id: product._id });
        cache.flushAll(); // Clear all product caches
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req: Request, res: Response) => {
    const {
        name = 'Sample name',
        price = 0,
        image = '/images/sample.jpg',
        brand = 'Sample brand',
        category = 'Sample category',
        countInStock = 0,
        description = 'Sample description',
    } = req.body || {};

    const product = new Product({
        name,
        price,
        user: (req as any).user._id,
        image,
        brand,
        category,
        countInStock,
        numReviews: 0,
        description,
    });

    const createdProduct = await product.save();
    cache.flushAll(); // Clear all product caches
    res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
    const {
        name,
        price,
        description,
        image,
        brand,
        category,
        countInStock,
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = name;
        product.price = price;
        product.description = description;
        product.image = image;
        product.brand = brand;
        product.category = category;
        product.countInStock = countInStock;

        const updatedProduct = await product.save();
        cache.flushAll(); // Clear all product caches
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});
