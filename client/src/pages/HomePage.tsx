import { useEffect } from 'react';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import { Truck, ShieldCheck, Headphones, CreditCard } from 'lucide-react';
import Product from '../components/Product';
import Hero from '../components/Hero';
import logger from '../utils/logger';

const HomePage = () => {
    const { data, isLoading, error } = useGetProductsQuery({
        keyword: '',
        pageSize: 12,
        pageNumber: 1
    });

    useEffect(() => {
        logger.info('HomePage Render - Status:', { isLoading, hasError: !!error, hasData: !!data });
    }, [isLoading, error, data]);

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
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Hero />

            {/* Features Section */}
            <div className="container mx-auto px-4 -mt-16 relative z-20 mb-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
                        { icon: ShieldCheck, title: "Secure Payment", desc: "100% secure payment" },
                        { icon: Headphones, title: "24/7 Support", desc: "Dedicated support" },
                        { icon: CreditCard, title: "Money Back", desc: "30-day guarantee" },
                    ].map((feature, index) => (
                        <div key={index} className="glass p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 transition-transform duration-300 group cursor-pointer">
                            <div className="bg-purple-100 p-3 rounded-full text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                                <feature.icon size={28} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 group-hover:text-purple-700 transition-colors">{feature.title}</h3>
                                <p className="text-sm text-gray-500">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 flex-1 pb-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                        Latest Arrivals
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Discover our newest collection of premium products, curated just for you.
                    </p>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 text-xl font-medium">
                        No products found matching your search.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-10">
                        {products.map((product: any) => (
                            <div key={product._id} className="transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
                                <Product product={product} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;
