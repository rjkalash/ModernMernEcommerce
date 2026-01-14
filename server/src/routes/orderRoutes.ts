import express from 'express';
import { addOrderItems, getOrderById, getMyOrders, getDashboardStats, getOrders } from '../controllers/orderController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/').post(protect, addOrderItems).get(protect, admin, getOrders);
router.route('/myorders').get(protect, getMyOrders);
router.route('/stats').get(protect, admin, getDashboardStats);
router.route('/:id').get(protect, getOrderById);

export default router;
