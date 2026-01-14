import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import { toggleWishlist } from '../slices/wishlistSlice';
import {
    ArrowLeft,
    Star,
    ShoppingCart,
    Heart,
    Share2,
    Minus,
    Plus,
    ShoppingBag,
    Check,
    Copy,
    Package,
    Shield,
    Truck,
    RefreshCw
} from 'lucide-react';

const ProductPage = () => {
    const { id: productId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

    // Redux State for Wishlist check
    const { wishlistItems } = useSelector((state: any) => state.wishlist);

    const [qty, setQty] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [imageError, setImageError] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [shareSuccess, setShareSuccess] = useState(false);

    const isWishlisted = product && wishlistItems.some((x: any) => x._id === product._id);

    // Mock additional images (in real app, this would come from product data)
    const productImages = product ? [product.image, product.image, product.image] : [];

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    const buyNowHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/shipping');
    };

    const wishlistHandler = () => {
        const item = {
            _id: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            rating: product.rating,
            numReviews: product.numReviews
        };
        dispatch(toggleWishlist(item));
    };

    const shareHandler = async () => {
        const shareData = {
            title: product.name,
            text: `Check out ${product.name} - $${product.price}`,
            url: window.location.href
        };

        try {
            // Try Web Share API first (mobile/modern browsers)
            if (navigator.share) {
                await navigator.share(shareData);
                setShareSuccess(true);
                setTimeout(() => setShareSuccess(false), 2000);
            } else {
                // Fallback to clipboard
                await navigator.clipboard.writeText(window.location.href);
                setShareSuccess(true);
                setTimeout(() => setShareSuccess(false), 2000);
            }
        } catch (err) {
            console.log('Share failed:', err);
        }
    };

    if (isLoading) return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
            <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <ShoppingBag className="text-purple-600" size={24} />
                </div>
            </div>
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-br from-red-50 to-pink-50">
            <div className="text-center">
                <div className="text-red-500 text-6xl mb-4">⚠️</div>
                <p className="text-red-600 font-bold text-xl">
                    Error: {(error as any)?.data?.message || (error as any).error}
                </p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pb-16">
            {/* Animated Background Elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
                <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
            </div>

            <div className="container mx-auto px-4 py-8 relative z-10">
                {/* Back Button */}
                <Link
                    className="inline-flex items-center text-gray-600 hover:text-purple-600 mb-8 transition-all duration-300 group bg-white/70 backdrop-blur-md px-4 py-2 rounded-full shadow-lg hover:shadow-xl"
                    to="/"
                >
                    <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-2 transition-transform" />
                    <span className="font-semibold">Back to Shopping</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                    {/* Image Section */}
                    <div className="space-y-6">
                        {/* Main Image */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl p-8 flex items-center justify-center min-h-[500px]">
                                {/* Stock Badge */}
                                <div className="absolute top-6 left-6 z-10">
                                    <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${product.countInStock > 0
                                        ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white'
                                        : 'bg-gradient-to-r from-red-400 to-pink-500 text-white'
                                        }`}>
                                        {product.countInStock > 0 ? '✓ In Stock' : '✗ Out of Stock'}
                                    </span>
                                </div>

                                {/* Wishlist Button */}
                                <button
                                    onClick={wishlistHandler}
                                    className={`absolute top-6 right-6 p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 z-10 ${isWishlisted
                                        ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                                        : 'bg-white/90 backdrop-blur-md text-gray-400 hover:text-red-500'
                                        }`}
                                >
                                    <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
                                </button>

                                {!imageError ? (
                                    <img
                                        src={productImages[selectedImage]}
                                        alt={product.name}
                                        className="max-w-full h-auto max-h-[450px] object-contain hover:scale-110 transition-transform duration-700 ease-out"
                                        onError={() => setImageError(true)}
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-8 rounded-full mb-4">
                                            <ShoppingBag size={100} className="text-purple-400" />
                                        </div>
                                        <span className="text-gray-400 font-medium">Product Image Unavailable</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Thumbnail Gallery */}
                        <div className="flex gap-4 justify-center">
                            {productImages.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(idx)}
                                    className={`relative w-24 h-24 rounded-xl overflow-hidden transition-all duration-300 ${selectedImage === idx
                                        ? 'ring-4 ring-purple-500 shadow-lg scale-110'
                                        : 'ring-2 ring-gray-200 hover:ring-purple-300 opacity-60 hover:opacity-100'
                                        }`}
                                >
                                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="space-y-6">
                        {/* Main Info Card */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
                                {/* Brand Badge */}
                                <div className="inline-block mb-4">
                                    <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold uppercase tracking-wider rounded-full shadow-lg">
                                        {product.brand}
                                    </span>
                                </div>

                                {/* Product Name */}
                                <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-gray-900 via-purple-900 to-pink-900 bg-clip-text text-transparent mb-4 leading-tight">
                                    {product.name}
                                </h1>

                                {/* Rating & Reviews */}
                                <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={20}
                                                    className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                                                />
                                            ))}
                                        </div>
                                        <span className="font-bold text-gray-900 text-lg">{product.rating}</span>
                                    </div>
                                    <span className="text-gray-400">|</span>
                                    <span className="text-gray-600 font-medium">{product.numReviews} Reviews</span>
                                </div>

                                {/* Price */}
                                <div className="mb-6">
                                    <span className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                        ${product.price}
                                    </span>
                                    <span className="text-gray-400 ml-3 text-lg line-through">${(product.price * 1.2).toFixed(2)}</span>
                                </div>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {product.description}
                                </p>

                                {/* Quantity Selector */}
                                {product.countInStock > 0 && (
                                    <div className="mb-6">
                                        <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                                            Quantity
                                        </label>
                                        <div className="flex items-center w-40 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl overflow-hidden">
                                            <button
                                                className="p-3 hover:bg-purple-100 text-purple-600 w-full transition-colors font-bold"
                                                onClick={() => setQty(Math.max(1, qty - 1))}
                                            >
                                                <Minus size={20} className="mx-auto" />
                                            </button>
                                            <span className="w-full text-center font-bold text-gray-900 text-lg">{qty}</span>
                                            <button
                                                className="p-3 hover:bg-purple-100 text-purple-600 w-full transition-colors font-bold"
                                                onClick={() => setQty(Math.min(product.countInStock || 10, qty + 1))}
                                            >
                                                <Plus size={20} className="mx-auto" />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="space-y-3">
                                    {/* Buy Now - Primary CTA */}
                                    <button
                                        onClick={buyNowHandler}
                                        className={`w-full py-4 px-6 rounded-xl flex items-center justify-center font-bold text-lg transition-all duration-300 transform active:scale-95 shadow-lg ${product.countInStock > 0
                                                ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_100%] hover:bg-right text-white shadow-purple-300 hover:shadow-xl hover:-translate-y-1'
                                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            }`}
                                        disabled={product.countInStock === 0}
                                    >
                                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                                        </svg>
                                        {product.countInStock > 0 ? 'Buy Now - Quick Checkout' : 'Out of Stock'}
                                    </button>

                                    {/* Secondary Actions Row */}
                                    <div className="flex gap-3">
                                        <button
                                            onClick={addToCartHandler}
                                            className={`flex-1 py-3.5 px-5 rounded-xl flex items-center justify-center font-bold text-base transition-all duration-300 transform active:scale-95 ${product.countInStock > 0
                                                    ? 'bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50 shadow-md hover:shadow-lg hover:-translate-y-0.5'
                                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed border-2 border-gray-300'
                                                }`}
                                            disabled={product.countInStock === 0}
                                        >
                                            <ShoppingCart size={20} className="mr-2" />
                                            Add to Cart
                                        </button>
                                        <button
                                            onClick={shareHandler}
                                            className="p-3.5 rounded-xl bg-white/90 backdrop-blur-md border-2 border-purple-200 hover:border-purple-400 text-purple-600 hover:bg-purple-50 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 relative group"
                                        >
                                            {shareSuccess ? (
                                                <Check size={22} className="text-green-500 animate-pulse" />
                                            ) : (
                                                <Share2 size={22} />
                                            )}
                                            {/* Tooltip */}
                                            <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                                                {shareSuccess ? 'Link Copied!' : 'Share Product'}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
                                { icon: Shield, title: 'Secure Payment', desc: '100% protected' },
                                { icon: RefreshCw, title: 'Easy Returns', desc: '30-day policy' },
                                { icon: Package, title: 'Premium Quality', desc: 'Guaranteed' }
                            ].map((feature, idx) => (
                                <div key={idx} className="bg-white/70 backdrop-blur-md rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:-translate-y-1">
                                    <feature.icon className="text-purple-600 mb-2" size={28} />
                                    <h3 className="font-bold text-gray-900 text-sm">{feature.title}</h3>
                                    <p className="text-xs text-gray-500">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tabs Section */}
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                    <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8">
                        {/* Tab Buttons */}
                        <div className="flex gap-2 mb-8 bg-gray-100 p-2 rounded-2xl">
                            {['Description', 'Reviews', 'Specifications'].map((tab) => (
                                <button
                                    key={tab}
                                    className={`flex-1 py-3 px-6 font-bold text-sm md:text-base capitalize transition-all duration-300 rounded-xl ${activeTab === tab.toLowerCase()
                                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105'
                                        : 'text-gray-500 hover:text-gray-700 hover:bg-white'
                                        }`}
                                    onClick={() => setActiveTab(tab.toLowerCase())}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <div className="text-gray-700 leading-relaxed min-h-[150px]">
                            {activeTab === 'description' && (
                                <div className="space-y-4 animate-fadeIn">
                                    <p className="text-lg">{product.description}</p>
                                    <p className="text-gray-600">
                                        Experience premium quality and outstanding performance with this top-tier product.
                                        Crafted with attention to detail and designed to exceed your expectations, this item
                                        represents the perfect blend of style, functionality, and value.
                                    </p>
                                </div>
                            )}
                            {activeTab === 'reviews' && (
                                <div className="text-center py-8 animate-fadeIn">
                                    <div className="inline-block p-6 bg-purple-50 rounded-full mb-4">
                                        <Star size={48} className="text-purple-400" />
                                    </div>
                                    <p className="text-lg font-semibold text-gray-700">No reviews yet</p>
                                    <p className="text-gray-500 mt-2">Be the first to review this amazing product!</p>
                                </div>
                            )}
                            {activeTab === 'specifications' && (
                                <div className="grid md:grid-cols-2 gap-4 animate-fadeIn">
                                    {[
                                        { label: 'Brand', value: product.brand },
                                        { label: 'Category', value: product.category },
                                        { label: 'SKU', value: product._id?.substring(0, 8).toUpperCase() },
                                        { label: 'Stock Status', value: product.countInStock > 0 ? 'Available' : 'Out of Stock' },
                                        { label: 'Rating', value: `${product.rating} / 5.0` },
                                        { label: 'Reviews', value: `${product.numReviews} customer reviews` }
                                    ].map((spec, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                                            <span className="font-bold text-gray-700">{spec.label}:</span>
                                            <span className="text-gray-600">{spec.value}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
