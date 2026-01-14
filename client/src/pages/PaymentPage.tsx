import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CreditCard, DollarSign, ArrowRight, ShieldCheck } from 'lucide-react';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentPage = () => {
    const [paymentMethod, setPaymentMethod] = useState('PayPal');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state: any) => state.cart);
    const { shippingAddress } = cart;

    useEffect(() => {
        if (!shippingAddress) {
            navigate('/shipping');
        }
    }, [shippingAddress, navigate]);

    const submitHandler = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                {/* Progress Indicator */}
                <div className="flex justify-center mb-10">
                    <div className="flex items-center space-x-4 text-sm font-medium">
                        <span className="text-gray-400">Sign In</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-gray-400">Shipping</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-purple-600">Payment</span>
                        <span className="text-gray-300">/</span>
                        <span className="text-gray-400">Place Order</span>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-6 text-white flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Payment Method</h2>
                            <p className="text-purple-100 opacity-90">Secure encrypted transaction.</p>
                        </div>
                        <ShieldCheck className="opacity-80" size={32} />
                    </div>

                    <form onSubmit={submitHandler} className="p-8 space-y-6">
                        <div className="space-y-4">
                            <label className="block text-lg font-bold text-gray-900 mb-4">Select Method</label>

                            {/* PayPal Option */}
                            <label className={`relative flex items-center p-6 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'PayPal' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-purple-200'}`}>
                                <input
                                    type="radio"
                                    className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300"
                                    name="paymentMethod"
                                    value="PayPal"
                                    checked={paymentMethod === 'PayPal'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <div className="ml-4 flex items-center flex-1">
                                    <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100 mr-4">
                                        <DollarSign size={24} className="text-blue-600" />
                                    </div>
                                    <span className="font-bold text-gray-900">PayPal or Credit Card</span>
                                </div>
                            </label>

                            {/* Stripe/Credit Card Option (Mock) */}
                            <label className={`relative flex items-center p-6 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'Stripe' ? 'border-purple-600 bg-purple-50' : 'border-gray-200 hover:border-purple-200'}`}>
                                <input
                                    type="radio"
                                    className="h-5 w-5 text-purple-600 focus:ring-purple-500 border-gray-300"
                                    name="paymentMethod"
                                    value="Stripe"
                                    checked={paymentMethod === 'Stripe'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <div className="ml-4 flex items-center flex-1">
                                    <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100 mr-4">
                                        <CreditCard size={24} className="text-gray-700" />
                                    </div>
                                    <span className="font-bold text-gray-900">Stripe / Credit Card</span>
                                </div>
                            </label>
                        </div>

                        <div className="pt-6">
                            <button
                                type="submit"
                                className="group w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Continue
                                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
