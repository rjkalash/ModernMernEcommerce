import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist, clearWishlist } from '../slices/wishlistSlice';
import Product from '../components/Product';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
    const dispatch = useDispatch();
    const { wishlistItems } = useSelector((state: any) => state.wishlist);

    const handleClearWishlist = () => {
        if (window.confirm('Are you sure you want to clear your wishlist?')) {
            dispatch(clearWishlist());
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Heart className="text-red-500 fill-current" size={32} />
                            <h1 className="text-3xl font-extrabold text-gray-900">Your Wishlist</h1>
                        </div>
                        <p className="text-gray-500">
                            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
                        </p>
                    </div>

                    {wishlistItems.length > 0 && (
                        <button
                            onClick={handleClearWishlist}
                            className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition-colors mt-4 md:mt-0"
                        >
                            <Trash2 size={18} />
                            Clear Wishlist
                        </button>
                    )}
                </div>

                {wishlistItems.length === 0 ? (
                    <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100 max-w-2xl mx-auto">
                        <div className="inline-flex justify-center items-center h-24 w-24 rounded-full bg-gray-50 mb-6">
                            <Heart size={48} className="text-gray-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            Seems like you haven't found anything you like yet. Browse our shop and save items you love!
                        </p>
                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700 transition-colors shadow-lg hover:-translate-y-1 transform"
                        >
                            <ShoppingBag size={20} />
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {wishlistItems.map((item: any) => (
                            <div key={item._id} className="relative group">
                                <Product product={item} />
                                <button
                                    onClick={() => dispatch(toggleWishlist(item))}
                                    className="absolute top-4 right-4 z-20 bg-white text-red-500 p-2 rounded-full shadow-md hover:bg-red-50 transition-colors"
                                    title="Remove from wishlist"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;
