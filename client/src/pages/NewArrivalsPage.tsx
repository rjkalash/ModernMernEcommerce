import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import { ArrowRight, Clock, Star } from 'lucide-react';

const NewArrivalsPage = () => {
    // In a real app, we would pass a sort param like sort=-createdAt
    const { data, isLoading, error } = useGetProductsQuery({ keyword: '', pageNumber: 1, pageSize: 8 });

    const products = data?.products || [];

    if (isLoading) return (
        <div className="flex justify-center items-center h-screen text-xl font-semibold text-gray-600">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mr-3"></div>
            Loading...
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center h-screen text-red-500 font-bold">
            Error: {(error as any)?.data?.message || (error as any).error}
        </div>
    );

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Banner for New Arrivals */}
            <div className="relative bg-gray-900 text-white py-24 px-4 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="New Arrivals"
                        className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
                </div>

                <div className="container mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 bg-purple-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-wider shadow-lg">
                        <Clock size={12} />
                        Just Dropped
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-tight drop-shadow-xl">
                        NEW <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">ARRIVALS</span>
                    </h1>
                    <p className="text-xl text-gray-200 max-w-2xl font-light leading-relaxed drop-shadow-md">
                        Be the first to experience the latest innovation and style. Our newest collection defines the future of premium tech and fashion.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Featured New Item (Mock Layout) */}
                {products.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24 bg-gray-50 rounded-3xl p-8 md:p-12 overflow-hidden border border-gray-100 shadow-sm">
                        <div className="order-2 md:order-1">
                            <span className="text-purple-600 font-bold tracking-widest text-sm mb-2 block">EDITOR'S PICK</span>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">{products[0].name}</h2>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                {products[0].description.substring(0, 150)}...
                            </p>
                            <div className="flex items-center gap-6 mb-8">
                                <span className="text-3xl font-bold text-gray-900">${products[0].price}</span>
                                <div className="flex items-center text-yellow-500">
                                    <Star fill="currentColor" size={20} />
                                    <span className="text-black font-medium ml-2">{products[0].rating} Rating</span>
                                </div>
                            </div>
                            <button className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 group">
                                Shop Now
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                        <div className="order-1 md:order-2 relative h-full min-h-[300px] md:min-h-[400px]">
                            <img
                                src={products[0].image}
                                alt={products[0].name}
                                className="w-full h-full object-cover object-center rounded-2xl shadow-2xl transform md:rotate-3 hover:rotate-0 transition-all duration-500"
                            />
                        </div>
                    </div>
                )}

                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Fresh This Week</h2>
                    <div className="h-px bg-gray-200 flex-1 ml-8"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product: any) => (
                        <div key={product._id} className="relative group">
                            <div className="absolute top-4 left-4 z-10 bg-black text-white text-xs font-bold px-2 py-1 rounded">NEW</div>
                            <Product product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewArrivalsPage;
