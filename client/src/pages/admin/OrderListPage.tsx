import { Link } from 'react-router-dom';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { Check, X } from 'lucide-react';

const OrderListPage = () => {
    const { data: orders, isLoading, error } = useGetOrdersQuery({});

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {(error as any)?.data?.message || (error as any).error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Orders</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">USER</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">DATE</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">TOTAL</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">PAID</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">DELIVERED</th>
                            <th className="py-4 px-6 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {orders.map((order: any) => (
                            <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-6 text-sm text-gray-500 font-mono">{order._id.substring(0, 8)}...</td>
                                <td className="py-4 px-6 text-sm font-medium text-gray-900">{order.user && order.user.name}</td>
                                <td className="py-4 px-6 text-sm text-gray-500">{order.createdAt.substring(0, 10)}</td>
                                <td className="py-4 px-6 text-sm font-bold text-gray-900">${order.totalPrice}</td>
                                <td className="py-4 px-6 text-sm">
                                    {order.isPaid ? (
                                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-medium">
                                            <Check size={12} /> {order.paidAt.substring(0, 10)}
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-xs font-medium">
                                            <X size={12} /> Not Paid
                                        </span>
                                    )}
                                </td>
                                <td className="py-4 px-6 text-sm">
                                    {order.isDelivered ? (
                                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-medium">
                                            <Check size={12} /> {order.deliveredAt.substring(0, 10)}
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-medium">
                                            <X size={12} /> Pending
                                        </span>
                                    )}
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <Link to={`/order/${order._id}`} className="text-purple-600 hover:text-purple-800 font-medium hover:underline text-sm">
                                        Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderListPage;
