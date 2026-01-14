import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useGetOrderDetailsQuery } from '../slices/ordersApiSlice';
import {
    CheckCircle,
    Package,
    MapPin,
    CreditCard,
    Download,
    Printer,
    Mail,
    Home,
    ChevronRight,
    Calendar,
    DollarSign
} from 'lucide-react';
import jsPDF from 'jspdf';

const OrderConfirmationPage = () => {
    const { id: orderId } = useParams();
    const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId);
    const [showConfetti, setShowConfetti] = useState(true);

    useEffect(() => {
        // Hide confetti after 3 seconds
        const timer = setTimeout(() => setShowConfetti(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    const printOrder = () => {
        window.print();
    };

    const downloadReceipt = () => {
        if (!order) return;

        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();
        let yPos = 20;

        // Header - Company Name
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text('MERNLUXE', pageWidth / 2, yPos, { align: 'center' });

        yPos += 10;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Premium E-Commerce Store', pageWidth / 2, yPos, { align: 'center' });

        // Order Confirmation Title
        yPos += 15;
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text('ORDER CONFIRMATION', pageWidth / 2, yPos, { align: 'center' });

        // Horizontal line
        yPos += 5;
        doc.setLineWidth(0.5);
        doc.line(20, yPos, pageWidth - 20, yPos);

        // Order Info
        yPos += 10;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Order ID: ${order._id}`, 20, yPos);
        yPos += 6;
        doc.text(`Order Date: ${new Date(order.createdAt).toLocaleString()}`, 20, yPos);
        yPos += 6;
        doc.text(`Payment Status: ${order.isPaid ? 'Paid' : 'Pending Payment'}`, 20, yPos);

        // Order Items Section
        yPos += 15;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('ORDER ITEMS', 20, yPos);
        yPos += 8;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');

        order.orderItems.forEach((item: any) => {
            if (yPos > 250) {
                doc.addPage();
                yPos = 20;
            }

            doc.text(item.name, 20, yPos);
            doc.text(`Qty: ${item.qty}`, 120, yPos);
            doc.text(`$${item.price}`, 150, yPos);
            doc.text(`$${(item.qty * item.price).toFixed(2)}`, 170, yPos, { align: 'right' });
            yPos += 6;
        });

        // Shipping Address
        yPos += 10;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('SHIPPING ADDRESS', 20, yPos);
        yPos += 8;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text(order.shippingAddress.address, 20, yPos);
        yPos += 6;
        doc.text(`${order.shippingAddress.city}, ${order.shippingAddress.postalCode}`, 20, yPos);
        yPos += 6;
        doc.text(order.shippingAddress.country, 20, yPos);

        // Payment Method
        yPos += 10;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('PAYMENT METHOD', 20, yPos);
        yPos += 8;

        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text(order.paymentMethod, 20, yPos);

        // Order Summary
        yPos += 15;
        doc.setLineWidth(0.3);
        doc.line(20, yPos, pageWidth - 20, yPos);

        yPos += 8;
        doc.setFontSize(10);
        doc.text('Subtotal:', 120, yPos);
        doc.text(`$${order.itemsPrice}`, 170, yPos, { align: 'right' });

        yPos += 6;
        doc.text('Shipping:', 120, yPos);
        doc.text(Number(order.shippingPrice) === 0 ? 'Free' : `$${order.shippingPrice}`, 170, yPos, { align: 'right' });

        yPos += 6;
        doc.text('Tax:', 120, yPos);
        doc.text(`$${order.taxPrice}`, 170, yPos, { align: 'right' });

        yPos += 8;
        doc.setLineWidth(0.5);
        doc.line(120, yPos, pageWidth - 20, yPos);

        yPos += 8;
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('TOTAL:', 120, yPos);
        doc.text(`$${order.totalPrice}`, 170, yPos, { align: 'right' });

        // Footer
        yPos += 20;
        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        doc.text('Thank you for your purchase!', pageWidth / 2, yPos, { align: 'center' });
        yPos += 5;
        doc.text(`Visit us at: ${window.location.origin}`, pageWidth / 2, yPos, { align: 'center' });
        yPos += 5;
        doc.text('For support: support@mernluxe.com', pageWidth / 2, yPos, { align: 'center' });

        // Save PDF
        doc.save(`Order-Receipt-${order._id.substring(0, 8).toUpperCase()}.pdf`);
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
                    <Package className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-purple-600" size={24} />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-screen bg-gradient-to-br from-red-50 to-pink-50">
                <div className="text-center">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <p className="text-red-600 font-bold text-xl">
                        Error loading order: {(error as any)?.data?.message || 'Order not found'}
                    </p>
                    <Link to="/" className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700">
                        Return Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pb-16">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
                <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
            </div>

            {/* Confetti Effect */}
            {showConfetti && (
                <div className="fixed inset-0 pointer-events-none z-50">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute animate-confetti"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: '-10%',
                                width: '10px',
                                height: '10px',
                                backgroundColor: ['#9333ea', '#ec4899', '#3b82f6', '#10b981'][Math.floor(Math.random() * 4)],
                                animationDelay: `${Math.random() * 3}s`,
                                animationDuration: `${3 + Math.random() * 2}s`
                            }}
                        />
                    ))}
                </div>
            )}

            <div className="container mx-auto px-4 py-12 relative z-10">
                {/* Success Header */}
                <div className="text-center mb-12">
                    <div className="inline-block relative mb-6">
                        <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-30"></div>
                        <div className="relative bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-6 shadow-2xl">
                            <CheckCircle size={64} className="text-white" strokeWidth={3} />
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent mb-4">
                        Order Confirmed!
                    </h1>
                    <p className="text-xl text-gray-600 mb-2">Thank you for your purchase! 🎉</p>
                    <p className="text-gray-500">
                        Your order <span className="font-bold text-purple-600">#{order?._id?.substring(0, 8).toUpperCase()}</span> has been successfully placed
                    </p>
                </div>

                {/* Breadcrumb */}
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-8 flex-wrap">
                    <Link to="/" className="hover:text-purple-600 transition-colors">Home</Link>
                    <ChevronRight size={16} />
                    <Link to="/cart" className="hover:text-purple-600 transition-colors">Cart</Link>
                    <ChevronRight size={16} />
                    <Link to="/shipping" className="hover:text-purple-600 transition-colors">Shipping</Link>
                    <ChevronRight size={16} />
                    <Link to="/payment" className="hover:text-purple-600 transition-colors">Payment</Link>
                    <ChevronRight size={16} />
                    <span className="text-green-600 font-semibold">Confirmation</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Left Column - Order Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Information */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                            <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                                        <Package className="text-purple-600 mr-3" size={28} />
                                        Order Items
                                    </h2>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={printOrder}
                                            className="p-2 rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors"
                                            title="Print Order"
                                        >
                                            <Printer size={20} />
                                        </button>
                                        <button
                                            onClick={downloadReceipt}
                                            className="p-2 rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors"
                                            title="Download Receipt"
                                        >
                                            <Download size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {order?.orderItems?.map((item: any, idx: number) => (
                                        <div key={idx} className="flex items-center gap-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-contain bg-white rounded-xl p-2"
                                            />
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-900">{item.name}</h3>
                                                <p className="text-sm text-gray-500">Quantity: {item.qty}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-purple-600">${(item.price * item.qty).toFixed(2)}</p>
                                                <p className="text-sm text-gray-500">${item.price} each</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                            <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                                <h2 className="text-xl font-bold text-gray-900 flex items-center mb-4">
                                    <MapPin className="text-purple-600 mr-3" size={24} />
                                    Shipping Address
                                </h2>
                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
                                    <p className="text-gray-700 leading-relaxed">
                                        {order?.shippingAddress?.address}<br />
                                        {order?.shippingAddress?.city}, {order?.shippingAddress?.postalCode}<br />
                                        {order?.shippingAddress?.country}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                            <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                                <h2 className="text-xl font-bold text-gray-900 flex items-center mb-4">
                                    <CreditCard className="text-purple-600 mr-3" size={24} />
                                    Payment Method
                                </h2>
                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6">
                                    <p className="text-gray-700 font-semibold">{order?.paymentMethod}</p>
                                    <p className="text-sm text-gray-500 mt-2">
                                        {order?.isPaid ? (
                                            <span className="text-green-600 font-bold flex items-center">
                                                <CheckCircle size={16} className="mr-1" /> Paid
                                            </span>
                                        ) : (
                                            <span className="text-amber-600 font-bold">Pending Payment</span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Order Summary & Actions */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Order Summary */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 rounded-3xl blur opacity-25 group-hover:opacity-35 transition duration-1000"></div>
                            <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                    <DollarSign className="text-green-600 mr-2" size={24} />
                                    Order Summary
                                </h2>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-semibold text-gray-900">${order?.itemsPrice}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span className="font-semibold text-gray-900">
                                            {Number(order?.shippingPrice) === 0 ? 'Free' : `$${order?.shippingPrice}`}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tax</span>
                                        <span className="font-semibold text-gray-900">${order?.taxPrice}</span>
                                    </div>
                                    <div className="border-t-2 border-gray-200 pt-4 flex justify-between items-center">
                                        <span className="text-xl font-bold text-gray-900">Total</span>
                                        <span className="text-2xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                                            ${order?.totalPrice}
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-6 space-y-3">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Calendar className="mr-2 text-purple-600" size={18} />
                                        <span>Order Date: {new Date(order?.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Mail className="mr-2 text-purple-600" size={18} />
                                        <span>Confirmation sent to your email</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <Link
                                to="/"
                                className="w-full py-4 px-6 rounded-xl flex items-center justify-center font-bold text-base bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                            >
                                <Home size={20} className="mr-2" />
                                Continue Shopping
                            </Link>
                            <Link
                                to="/profile"
                                className="w-full py-4 px-6 rounded-xl flex items-center justify-center font-bold text-base bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                            >
                                <Package size={20} className="mr-2" />
                                Track Order
                            </Link>
                        </div>

                        {/* Next Steps */}
                        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-6 border-2 border-purple-200">
                            <h3 className="font-bold text-gray-900 mb-3 text-lg">What's Next?</h3>
                            <ul className="space-y-3 text-sm text-gray-700">
                                <li className="flex items-start">
                                    <CheckCircle size={18} className="text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>We'll send you a confirmation email shortly</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle size={18} className="text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Your order will be processed within 24 hours</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckCircle size={18} className="text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                    <span>Estimated delivery: 3-5 business days</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hidden Printable Section */}
            <div className="print-area hidden print:block">
                <div className="max-w-4xl mx-auto p-8">
                    {/* Header */}
                    <div className="text-center mb-8 border-b-2 border-gray-300 pb-6">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">MERNLUXE</h1>
                        <p className="text-sm text-gray-600">Premium E-Commerce Store</p>
                        <h2 className="text-xl font-bold text-gray-900 mt-4">ORDER CONFIRMATION</h2>
                    </div>

                    {/* Order Info */}
                    <div className="mb-6">
                        <p className="text-sm"><strong>Order ID:</strong> {order?._id}</p>
                        <p className="text-sm"><strong>Order Date:</strong> {new Date(order?.createdAt).toLocaleString()}</p>
                        <p className="text-sm"><strong>Payment Status:</strong> {order?.isPaid ? 'Paid' : 'Pending Payment'}</p>
                    </div>

                    {/* Order Items */}
                    <div className="mb-6">
                        <h3 className="text-lg font-bold mb-3 border-b border-gray-300 pb-2">ORDER ITEMS</h3>
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-300">
                                    <th className="text-left py-2">Item</th>
                                    <th className="text-center py-2">Qty</th>
                                    <th className="text-right py-2">Price</th>
                                    <th className="text-right py-2">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order?.orderItems?.map((item: any, idx: number) => (
                                    <tr key={idx} className="border-b border-gray-200">
                                        <td className="py-2">{item.name}</td>
                                        <td className="text-center py-2">{item.qty}</td>
                                        <td className="text-right py-2">${item.price}</td>
                                        <td className="text-right py-2">${(item.qty * item.price).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Shipping Address */}
                    <div className="mb-6">
                        <h3 className="text-lg font-bold mb-3 border-b border-gray-300 pb-2">SHIPPING ADDRESS</h3>
                        <p className="text-sm">{order?.shippingAddress?.address}</p>
                        <p className="text-sm">{order?.shippingAddress?.city}, {order?.shippingAddress?.postalCode}</p>
                        <p className="text-sm">{order?.shippingAddress?.country}</p>
                    </div>

                    {/* Payment Method */}
                    <div className="mb-6">
                        <h3 className="text-lg font-bold mb-3 border-b border-gray-300 pb-2">PAYMENT METHOD</h3>
                        <p className="text-sm">{order?.paymentMethod}</p>
                    </div>

                    {/* Order Summary */}
                    <div className="border-t-2 border-gray-300 pt-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span>Subtotal:</span>
                            <span>${order?.itemsPrice}</span>
                        </div>
                        <div className="flex justify-between text-sm mb-2">
                            <span>Shipping:</span>
                            <span>{Number(order?.shippingPrice) === 0 ? 'Free' : `$${order?.shippingPrice}`}</span>
                        </div>
                        <div className="flex justify-between text-sm mb-4">
                            <span>Tax:</span>
                            <span>${order?.taxPrice}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t-2 border-gray-300 pt-4">
                            <span>TOTAL:</span>
                            <span>${order?.totalPrice}</span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="text-center mt-8 pt-6 border-t border-gray-300 text-sm text-gray-600">
                        <p>Thank you for your purchase!</p>
                        <p>Visit us at: {window.location.origin}</p>
                        <p>For support: support@mernluxe.com</p>
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @keyframes confetti {
                    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
                }
                .animate-confetti {
                    animation: confetti linear forwards;
                }
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .print-area, .print-area * {
                        visibility: visible;
                    }
                    .print-area {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                    }
                    @page {
                        margin: 1cm;
                    }
                }
            `}</style>
        </div>
    );
};

export default OrderConfirmationPage;
