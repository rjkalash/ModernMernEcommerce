import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetProductsQuery, useCreateProductMutation, useDeleteProductMutation } from '../../slices/productsApiSlice';
import { Edit, Trash2, Plus, X, Save } from 'lucide-react';
import { toast } from 'react-toastify';

const ProductListPage = () => {
    const { data, isLoading, error, refetch } = useGetProductsQuery({});

    const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();
    const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation();

    // Modal State
    const [showModal, setShowModal] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [countInStock, setCountInStock] = useState(0);
    const [description, setDescription] = useState('');

    const deleteHandler = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id).unwrap();
                toast.success('Product deleted successfully');
                refetch();
            } catch (err: any) {
                toast.error(err?.data?.message || err?.error || 'Failed to delete product');
            }
        }
    };

    const openCreateModal = () => {
        setName('');
        setPrice(0);
        setImage('/images/sample.jpg'); // Default
        setBrand('');
        setCategory('');
        setCountInStock(0);
        setDescription('');
        setShowModal(true);
    };

    const submitCreateHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createProduct({
                name,
                price,
                image,
                brand,
                category,
                countInStock,
                description,
            }).unwrap();

            setShowModal(false);
            refetch();
            toast.success('Product created successfully');
            // Optional: navigate to edit page if needed, but user might just want to stay on list
            // navigate(`/admin/product/${res._id}/edit`); 
        } catch (err: any) {
            toast.error(err?.data?.message || err.error);
        }
    };

    if (isLoading) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading products...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
                Error: {(error as any)?.data?.message || (error as any).error}
            </div>
        </div>
    );

    const products = data?.products || [];
    const isOperating = loadingCreate || loadingDelete;

    return (
        <div className="container mx-auto px-4 py-8 relative">
            {/* Loading Overlay */}
            {isOperating && (
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 shadow-2xl flex items-center gap-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                        <span className="text-gray-700 font-medium">
                            {loadingCreate ? 'Creating product...' : 'Deleting product...'}
                        </span>
                    </div>
                </div>
            )}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Products</h1>
                <button
                    className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors shadow-lg shadow-gray-200"
                    onClick={openCreateModal}
                >
                    <Plus size={18} />
                    Create Product
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">NAME</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">PRICE</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">CATEGORY</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">BRAND</th>
                            <th className="py-4 px-6 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product: any) => (
                            <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-6 text-sm text-gray-500 font-mono">{product._id.substring(0, 8)}...</td>
                                <td className="py-4 px-6 text-sm font-medium text-gray-900">{product.name}</td>
                                <td className="py-4 px-6 text-sm text-gray-700">${product.price}</td>
                                <td className="py-4 px-6 text-sm text-gray-500">{product.category}</td>
                                <td className="py-4 px-6 text-sm text-gray-500">{product.brand}</td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex justify-end items-center gap-3">
                                        <Link to={`/admin/product/${product._id}/edit`} className="text-blue-600 hover:text-blue-800 transition-colors">
                                            <Edit size={18} />
                                        </Link>
                                        <button
                                            type="button"
                                            className="text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                deleteHandler(product._id);
                                            }}
                                            disabled={loadingDelete}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create Product Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                            <h2 className="text-xl font-bold text-gray-900">Create New Product</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-full"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={submitCreateHandler} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter product name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Price</label>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        value={price}
                                        onChange={(e) => setPrice(Number(e.target.value))}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Count In Stock</label>
                                    <input
                                        type="number"
                                        placeholder="0"
                                        value={countInStock}
                                        onChange={(e) => setCountInStock(Number(e.target.value))}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Electronics"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Brand</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Apple"
                                        value={brand}
                                        onChange={(e) => setBrand(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Image URL</label>
                                <input
                                    type="text"
                                    placeholder="/images/sample.jpg"
                                    value={image}
                                    onChange={(e) => setImage(e.target.value)}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                                <textarea
                                    placeholder="Enter product description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    required
                                ></textarea>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loadingCreate}
                                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-bold transition-colors shadow-lg shadow-purple-900/20 flex items-center gap-2"
                                >
                                    {loadingCreate ? (
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white"></div>
                                    ) : (
                                        <Save size={18} />
                                    )}
                                    Create Product
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductListPage;
