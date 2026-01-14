import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Heart } from 'lucide-react';
import { toggleWishlist } from '../slices/wishlistSlice';

const Product = ({ product }: { product: any }) => {
    const [imageError, setImageError] = useState(false);
    const dispatch = useDispatch();
    const { wishlistItems } = useSelector((state: any) => state.wishlist);

    const isWishlisted = wishlistItems.some((x: any) => x._id === product._id);

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating to product page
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

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 h-full border border-gray-100 hover:border-purple-200 flex flex-col group/card relative">
            <Link to={`/product/${product._id}`} className="block relative group overflow-hidden bg-gray-50 h-[300px]">
                {!imageError ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700 ease-in-out mix-blend-multiply"
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 group-hover:bg-gray-100 transition-colors">
                        <div className="bg-white p-4 rounded-full shadow-sm mb-3">
                            <ShoppingBag size={32} className="text-purple-300" />
                        </div>
                        <span className="text-sm font-medium text-gray-400">Product Image</span>
                    </div>
                )}

                {/* Wishlist Button Overlay */}
                <button
                    onClick={handleWishlistClick}
                    className={`absolute top-4 right-4 p-2.5 rounded-full shadow-lg transition-all duration-300 transform translate-y-[-10px] opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 z-10 ${isWishlisted ? 'bg-white text-red-500 hover:bg-red-50' : 'bg-white text-gray-400 hover:text-red-500 hover:bg-red-50'
                        }`}
                >
                    <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
            </Link>

            <div className="p-6 flex flex-col flex-1">
                <div className="mb-2">
                    <span className="text-xs font-bold text-purple-600 tracking-wider uppercase bg-purple-50 px-2 py-1 rounded-md">
                        {product.brand || 'Brand'}
                    </span>
                </div>
                <Link to={`/product/${product._id}`}>
                    <h2 className="text-lg font-bold text-gray-800 mb-2 hover:text-purple-600 transition-colors line-clamp-2 leading-snug">
                        {product.name}
                    </h2>
                </Link>

                <div className="mt-auto pt-4 flex items-end justify-between border-t border-gray-50">
                    <div>
                        <span className="text-sm text-gray-400 block mb-1">Price</span>
                        <span className="text-2xl font-extrabold text-gray-900">${product.price}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium text-gray-700 bg-gray-50 px-2 py-1 rounded-lg">
                        <span className="text-yellow-400">★</span>
                        <span>{product.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;
