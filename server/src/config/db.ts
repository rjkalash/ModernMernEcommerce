import mongoose from 'mongoose';
import logger from '../utils/logger';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mern-ecommerce', {
            // These options can help with SSL handshake issues on some networks/Node versions
            tls: true,
            tlsAllowInvalidCertificates: true, // Only for debugging/development
        });
        logger.info(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        // Do not exit process in dev to allow retries?
        process.exit(1);
    }
};

export default connectDB;
