import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import { Filter, ChevronDown, Check } from 'lucide-react';

const ShopPage = () => {
    const [searchParams] = useSearchParams();
    const urlKeyword = searchParams.get('keyword') || '';
    const urlCategory = searchParams.get('category') || '';

    // Filter States
    const [priceRange, setPriceRange] = useState(1000); // Only filtering max price for now
    const [selectedCategories, setSelectedCategories] = useState<string[]>(urlCategory ? [urlCategory] : []);
    const [sortOption, setSortOption] = useState(''); // 'price-asc', 'price-desc', 'rating', etc.
    const [isSortOpen, setIsSortOpen] = useState(false);

    // Queries
    const { data, isLoading, error } = useGetProductsQuery({
        keyword: urlKeyword,
        pageNumber: 1,
        pageSize: 12,
        category: selectedCategories.join(','),
        maxPrice: priceRange,
        sort: sortOption
    });

    const products = data?.products || [];

    const handleCategoryChange = (category: string) => {
        setSelectedCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const sortOptions = [
        { label: 'Featured', value: '' },
        { label: 'Price: Low to High', value: 'price-asc' },
        { label: 'Price: High to Low', value: 'price-desc' },
        { label: 'Avg. Rating', value: 'rating' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pt-8 pb-12">
            <div className="container mx-auto px-4">
                {/* Page Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                            {urlKeyword ? `Search Results: "${urlKeyword}"` : 'Shop All Products'}
                        </h1>
                        <p className="text-gray-500">
                            {urlKeyword ? 'We found these items matching your search' : 'Explore our premium collection of electronics and accessories'}
                        </p>
                    </div>
                    <div className="mt-4 md:mt-0 flex items-center gap-4">
                        <span className="text-gray-500 text-sm font-medium">
                            {products.length} Products Found
                        </span>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsSortOpen(!isSortOpen)}
                                className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:border-purple-500 hover:text-purple-600 transition-all shadow-sm"
                            >
                                Sort By: {sortOptions.find(o => o.value === sortOption)?.label}
                                <ChevronDown size={16} />
                            </button>

                            {isSortOpen && (
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 p-1 z-20 animate-in fade-in slide-in-from-top-2">
                                    {sortOptions.map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => {
                                                setSortOption(option.value);
                                                setIsSortOpen(false);
                                            }}
                                            className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors flex items-center justify-between ${sortOption === option.value ? 'bg-purple-50 text-purple-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
                                                }`}
                                        >
                                            {option.label}
                                            {sortOption === option.value && <Check size={14} />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <div className="lg:w-1/4 space-y-8">
                        {/* Categories */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">
                                <Filter size={18} className="text-purple-600" />
                                Filters
                            </h3>

                            <div className="mb-8">
                                <h4 className="font-semibold text-sm text-gray-900 mb-4 uppercase tracking-wider">Categories</h4>
                                <ul className="space-y-3">
                                    {['Electronics', 'Cameras', 'Computers', 'Audio', 'Accessories', 'Phones'].map(cat => (
                                        <li key={cat}>
                                            <label className="flex items-center gap-3 cursor-pointer group">
                                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategories.includes(cat) ? 'bg-purple-600 border-purple-600' : 'border-gray-300 bg-white group-hover:border-purple-400'
                                                    }`}>
                                                    {selectedCategories.includes(cat) && <Check size={12} className="text-white" />}
                                                </div>
                                                <input
                                                    type="checkbox"
                                                    className="hidden"
                                                    checked={selectedCategories.includes(cat)}
                                                    onChange={() => handleCategoryChange(cat)}
                                                />
                                                <span className={`text-sm transition-colors ${selectedCategories.includes(cat) ? 'text-purple-700 font-medium' : 'text-gray-600 group-hover:text-purple-600'}`}>
                                                    {cat}
                                                </span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Price Range */}
                            <div>
                                <h4 className="font-semibold text-sm text-gray-900 mb-4 uppercase tracking-wider">Max Price: ${priceRange}</h4>
                                <input
                                    type="range"
                                    min="0"
                                    max="2000"
                                    step="50"
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(Number(e.target.value))}
                                />
                                <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
                                    <span>$0</span>
                                    <span>$2000+</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="lg:w-3/4">
                        {isLoading ? (
                            <div className="flex justify-center items-center h-96">
                                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
                            </div>
                        ) : error ? (
                            <div className="bg-red-50 text-red-500 p-4 rounded-xl text-center font-medium">
                                Error: {(error as any)?.data?.message || (error as any).error}
                            </div>
                        ) : products.length === 0 ? (
                            <div className="bg-white p-16 rounded-2xl text-center shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                                <div className="bg-gray-50 p-6 rounded-full mb-4">
                                    <Filter size={48} className="text-gray-300" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
                                <p className="text-gray-500 max-w-sm mx-auto">
                                    We couldn't find any products matching your current filters. Try unticking some boxes or adjusting the price range.
                                </p>
                                <button
                                    onClick={() => {
                                        setSelectedCategories([]);
                                        setPriceRange(2000);
                                        setSortOption('');
                                    }}
                                    className="mt-6 text-purple-600 font-bold hover:text-purple-700 underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map((product: any) => (
                                    <div key={product._id} className="h-[430px]"> {/* Fixed height container to ensure alignment */}
                                        <Product product={product} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopPage;
