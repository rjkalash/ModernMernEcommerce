import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, ArrowRight, ShoppingBag, Minus, Plus, CreditCard } from 'lucide-react';
import { addToCart, removeFromCart } from '../slices/cartSlice';

const CartPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state: any) => state.cart);
    const { cartItems } = cart;

    const addToCartHandler = async (product: any, qty: number) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const removeFromCartHandler = (id: string) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    const cartCount = cartItems.reduce((acc: number, item: any) => acc + item.qty, 0);
    const cartSubtotal = cartItems.reduce((acc: number, item: any) => acc + item.qty * item.price, 0).toFixed(2);
    const shippingEstimate = Number(cartSubtotal) > 100 ? 0 : 15; // Example logic
    const taxEstimate = (Number(cartSubtotal) * 0.08).toFixed(2);
    const orderTotal = (Number(cartSubtotal) + shippingEstimate + Number(taxEstimate)).toFixed(2);

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-80px)] py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center">
                    <ShoppingBag className="mr-3" />
                    Shopping Cart ({cartCount} items)
                </h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-3xl shadow-sm p-16 text-center">
                        <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag size={48} className="text-purple-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added any items to the cart yet. Explore our top categories and find something you like!</p>
                        <Link to="/" className="inline-flex items-center px-8 py-3 rounded-full bg-purple-600 text-white font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-200">
                            Start Shopping <ArrowRight size={20} className="ml-2" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            {cartItems.map((item: any) => (
                                <div key={item._id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 transition-all hover:shadow-md">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-24 h-24 object-contain rounded-xl bg-gray-50 p-2"
                                    />

                                    <div className="flex-1 text-center sm:text-left">
                                        <Link to={`/product/${item._id}`} className="text-lg font-bold text-gray-900 hover:text-purple-600 transition-colors line-clamp-1">
                                            {item.name}
                                        </Link>
                                        <p className="text-gray-500 text-sm mt-1 mb-3">Brand: {item.brand || 'Premium'}</p>
                                        <div className="font-bold text-xl text-purple-600">${item.price}</div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-200">
                                            <button
                                                className="p-2 text-gray-600 hover:text-purple-600 disabled:opacity-50"
                                                onClick={() => addToCartHandler(item, Math.max(1, item.qty - 1))}
                                                disabled={item.qty <= 1}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-8 text-center font-semibold text-gray-900">{item.qty}</span>
                                            <button
                                                className="p-2 text-gray-600 hover:text-purple-600 disabled:opacity-50"
                                                onClick={() => addToCartHandler(item, Math.min(item.countInStock || 10, item.qty + 1))}
                                                disabled={item.qty >= (item.countInStock || 10)}
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>

                                        <button
                                            className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                            onClick={() => removeFromCartHandler(item._id)}
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sticky top-24">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span className="font-semibold text-gray-900">${cartSubtotal}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span className="font-semibold text-gray-900">{shippingEstimate === 0 ? 'Free' : `$${shippingEstimate}`}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tax Estimate</span>
                                        <span className="font-semibold text-gray-900">${taxEstimate}</span>
                                    </div>
                                    <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                                        <span className="text-lg font-bold text-gray-900">Order Total</span>
                                        <span className="text-2xl font-extrabold text-purple-600">${orderTotal}</span>
                                    </div>
                                </div>

                                <button
                                    className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={cartItems.length === 0}
                                    onClick={checkoutHandler}
                                >
                                    Proceed to Checkout
                                    <CreditCard size={20} className="ml-2" />
                                </button>

                                <p className="text-xs text-center text-gray-400 mt-4">
                                    Secure Checkout - SSL Encrypted
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
