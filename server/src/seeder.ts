import mongoose from 'mongoose';
import dotenv from 'dotenv';
import users from './data/users';
import products from './data/products';
import User from './models/User';
import Product from './models/Product';
import Order from './models/Order';
import connectDB from './config/db';

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        const createdUsers = [];
        for (const user of users) {
            const createdUser = await User.create(user);
            createdUsers.push(createdUser);
        }

        const adminUser = createdUsers[0]._id;

        // ORIGINAL SAMPLE PRODUCTS
        const sampleProducts = products.map((product) => {
            return { ...product, user: adminUser };
        });

        await Product.insertMany(sampleProducts);

        // GENERATE 50 FAKE PRODUCTS FOR PERFORMANCE TESTING (with real images)
        const { faker } = await import('@faker-js/faker');

        const placeholderImages = [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Red shoes
            'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Smart watch
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Headphones
            'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // PS5
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Watch white
            'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Polaroid
            'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Perfume
            'https://images.unsplash.com/photo-1572569028738-411a56103b30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Beats
            'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Laptop
        ];

        const fakeProducts = [];
        for (let i = 0; i < 50; i++) {
            const randomImage = placeholderImages[Math.floor(Math.random() * placeholderImages.length)];

            fakeProducts.push({
                user: adminUser,
                name: faker.commerce.productName(),
                image: randomImage,
                brand: faker.company.name(),
                category: faker.commerce.department(),
                description: faker.commerce.productDescription(),
                rating: faker.number.float({ min: 1, max: 5, fractionDigits: 1 }),
                numReviews: faker.number.int({ min: 0, max: 100 }),
                price: faker.commerce.price(),
                countInStock: faker.number.int({ min: 0, max: 100 }),
            });
        }

        await Product.insertMany(fakeProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await Product.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
