import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { MapPin, CreditCard, ShoppingBag, CheckCircle, ArrowRight } from 'lucide-react';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state: any) => state.cart);

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    // Calculate prices
    const addDecimals = (num: number) => {
        return (Math.round(num * 100) / 100).toFixed(2);
    };

    const itemsPrice = addDecimals(
        cart.cartItems.reduce((acc: number, item: any) => acc + item.price * item.qty, 0)
    );
    const shippingPrice = addDecimals(Number(itemsPrice) > 100 ? 0 : 15);
    const taxPrice = addDecimals(Number((0.15 * Number(itemsPrice)).toFixed(2)));
    const totalPrice = (
        Number(itemsPrice) +
        Number(shippingPrice) +
        Number(taxPrice)
    ).toFixed(2);

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.shippingAddress.address, cart.paymentMethod, navigate]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: itemsPrice,
                shippingPrice: shippingPrice,
                taxPrice: taxPrice,
                totalPrice: totalPrice,
            }).unwrap();
            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Progress Indicator */}
                <div className="flex justify-center mb-10">
                    <div className="flex items-center space-x-4 text-sm font-medium">
                        <span className="text-gray-400">Sign In</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-gray-400">Shipping</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-gray-400">Payment</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-purple-600">Place Order</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Details */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Shipping Info */}
                        <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                            <h2 className="text-xl font-bold flex items-center mb-4 text-gray-900">
                                <MapPin className="text-purple-600 mr-2" /> Shipping Address
                            </h2>
                            <p className="text-gray-600 ml-8">
                                {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                                {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                            </p>
                        </div>

                        {/* Payment Info */}
                        <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                            <h2 className="text-xl font-bold flex items-center mb-4 text-gray-900">
                                <CreditCard className="text-purple-600 mr-2" /> Payment Method
                            </h2>
                            <p className="text-gray-600 ml-8">
                                Method: <span className="font-semibold text-gray-900">{cart.paymentMethod}</span>
                            </p>
                        </div>

                        {/* Order Items */}
                        <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                            <h2 className="text-xl font-bold flex items-center mb-6 text-gray-900">
                                <ShoppingBag className="text-purple-600 mr-2" /> Order Items
                            </h2>
                            {cart.cartItems.length === 0 ? (
                                <div className="text-gray-500 ml-8">Your cart is empty</div>
                            ) : (
                                <div className="space-y-6">
                                    {cart.cartItems.map((item: any, index: number) => (
                                        <div key={index} className="flex items-center justify-between border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                                            <div className="flex items-center space-x-6">
                                                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded-lg p-2" />
                                                <Link to={`/product/${item._id}`} className="font-bold text-gray-900 hover:text-purple-600 transition-colors">
                                                    {item.name}
                                                </Link>
                                            </div>
                                            <div className="text-gray-600 font-medium">
                                                {item.qty} x ${item.price} = <span className="text-gray-900 font-bold">${(item.qty * item.price).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <CheckCircle className="text-green-500 mr-2" /> Order Summary
                            </h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-600">
                                    <span>Items</span>
                                    <span className="font-semibold text-gray-900">${itemsPrice}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="font-semibold text-gray-900">${shippingPrice}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax</span>
                                    <span className="font-semibold text-gray-900">${taxPrice}</span>
                                </div>
                                <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-lg">
                                    <span className="font-bold text-gray-900">Total</span>
                                    <span className="font-extrabold text-purple-600">${totalPrice}</span>
                                </div>
                            </div>

                            {error && (
                                <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm font-medium">
                                    {(error as any)?.data?.message || 'An error occurred'}
                                </div>
                            )}

                            <button
                                className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={cart.cartItems.length === 0 || isLoading}
                                onClick={placeOrderHandler}
                            >
                                {isLoading ? 'Processing...' : 'Place Order'}
                                <ArrowRight size={20} className="ml-2" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderPage;
