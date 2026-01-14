import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import { ArrowRight, Box } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock Brands Data
const BRANDS = [
    { name: 'Apple', logo: '🍎', color: 'bg-gray-100', desc: 'Innovation at its core' },
    { name: 'Samsung', logo: 'S', color: 'bg-blue-50', desc: 'Inspire the World' },
    { name: 'Sony', logo: 'SONY', color: 'bg-black text-white', desc: 'Be Moved' },
    { name: 'Canon', logo: 'C', color: 'bg-red-50', desc: 'Delighting You Always' },
    { name: 'Logitech', logo: 'logi', color: 'bg-teal-50', desc: 'Defy Logic' },
    { name: 'Bose', logo: 'BOSE', color: 'bg-gray-200', desc: 'Better Sound Through Research' }
];

const BrandsPage = () => {
    // Fetch products to show "Featured from Brands"
    const { data, isLoading, error } = useGetProductsQuery({ keyword: '', pageNumber: 1, pageSize: 4 });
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
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 py-16 px-4 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Premium Brands</h1>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                    We partner with the world's leading tech and lifestyle brands to bring you nothing but the best quality and authenticity.
                </p>
            </div>

            <div className="container mx-auto px-4 py-16">

                {/* Brand Grid */}
                <h2 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-purple-600 pl-4">Our Partners</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
                    {BRANDS.map((brand) => (
                        <div key={brand.name} className="flex flex-col items-center group cursor-pointer">
                            <div className={`${brand.color} w-32 h-32 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-lg group-hover:-translate-y-2 transition-all duration-300 mb-4 text-2xl font-bold overflow-hidden border border-gray-100`}>
                                <span className="tracking-widest">{brand.logo}</span>
                            </div>
                            <h3 className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors">{brand.name}</h3>
                            <p className="text-xs text-gray-500 text-center px-2">{brand.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Brand Spotlight (Mock Logic - simply showing products) */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-md mb-20">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-10">
                        <div>
                            <span className="text-purple-600 font-bold tracking-widest text-sm mb-2 block uppercase">Brand Spotlight</span>
                            <h2 className="text-3xl font-bold text-gray-900">Apple Collection</h2>
                        </div>
                        <Link to="/shop" className="text-gray-900 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform mt-4 md:mt-0">
                            View All Products <ArrowRight size={20} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product: any) => (
                            <Product key={product._id} product={product} />
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="bg-gray-900 text-white rounded-3xl p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-800 to-indigo-900 opacity-50"></div>
                    <div className="relative z-10">
                        <Box size={48} className="mx-auto mb-6 text-purple-300" />
                        <h2 className="text-3xl font-bold mb-4">Official Retail Partner</h2>
                        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
                            All our products are sourced directly from manufacturers, ensuring 100% authenticity and valid international warranties.
                        </p>
                        <Link to="/shop" className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                            Start Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrandsPage;
