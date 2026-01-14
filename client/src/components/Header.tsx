import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, Menu, X, Search, Heart, ShoppingBag } from 'lucide-react';
import { logout } from '../slices/authSlice';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [keyword, setKeyword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Redux State
    const { cartItems } = useSelector((state: any) => state.cart);
    const { wishlistItems } = useSelector((state: any) => state.wishlist);
    const { userInfo } = useSelector((state: any) => state.auth);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/shop?keyword=${keyword}`);
            setIsSearchOpen(false);
        } else {
            navigate('/shop');
        }
    };

    const logoutHandler = () => {
        dispatch(logout());
        navigate('/login');
        setIsMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-purple-600 text-white p-1.5 rounded-lg group-hover:bg-purple-700 transition-colors">
                            <ShoppingBag size={24} />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tighter bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                            MERN<span className="text-purple-600">LUXE</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {['Home', 'Shop', 'New Arrivals', 'Brands', 'Contact'].map((item) => (
                            <Link
                                key={item}
                                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                                className="text-gray-600 hover:text-purple-600 font-medium text-sm tracking-wide transition-colors relative group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-5">
                        {/* Search Toggle */}
                        <div className="relative">
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="text-gray-500 hover:text-purple-600 transition-colors p-1 rounded-full hover:bg-gray-100"
                            >
                                <Search size={20} />
                            </button>
                            {isSearchOpen && (
                                <div className="absolute right-0 top-full mt-2 w-72 bg-white shadow-xl rounded-xl p-3 border border-gray-100 z-50 animate-in fade-in slide-in-from-top-2">
                                    <form onSubmit={handleSearch} className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            className="w-full pl-4 pr-10 py-2 rounded-lg bg-gray-50 border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                                            value={keyword}
                                            onChange={(e) => setKeyword(e.target.value)}
                                            autoFocus
                                        />
                                        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600">
                                            <Search size={16} />
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>

                        {/* Wishlist */}
                        <Link to="/wishlist" className="text-gray-500 hover:text-purple-600 transition-colors p-1 rounded-full hover:bg-gray-100 relative">
                            <Heart size={20} />
                            {wishlistItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-sm">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>

                        {/* Cart */}
                        <Link to="/cart" className="text-gray-500 hover:text-purple-600 transition-colors p-1 rounded-full hover:bg-gray-100 relative">
                            <ShoppingCart size={20} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full shadow-sm">
                                    {cartItems.reduce((acc: number, item: any) => acc + item.qty, 0)}
                                </span>
                            )}
                        </Link>

                        <div className="w-px h-6 bg-gray-200 mx-2"></div>

                        {userInfo ? (
                            <div className="relative group/user">
                                <button className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-all duration-300 shadow hover:shadow-lg transform hover:-translate-y-0.5 text-sm font-medium">
                                    <User size={16} />
                                    <span>{userInfo.name.split(' ')[0]}</span>
                                </button>
                                <div className="absolute right-0 top-full pt-2 w-48 hidden group-hover/user:block z-50">
                                    <div className="bg-white rounded-xl shadow-xl py-2 border border-gray-100 animate-in fade-in slide-in-from-top-2">
                                        {userInfo.isAdmin && (
                                            <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600">
                                                Admin Dashboard
                                            </Link>
                                        )}
                                        <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600">
                                            Profile
                                        </Link>
                                        <button onClick={logoutHandler} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-all duration-300 shadow hover:shadow-lg transform hover:-translate-y-0.5 text-sm font-medium"
                            >
                                <User size={16} />
                                <span>Sign In</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden text-gray-700 p-2 rounded-md hover:bg-gray-100 transition-colors focus:outline-none"
                    >
                        {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white border-b shadow-lg animate-in slide-in-from-top-5 duration-300">
                        <div className="px-4 py-6 flex flex-col space-y-4">
                            <form onSubmit={handleSearch} className="relative mb-4">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="w-full pl-4 pr-10 py-3 rounded-xl bg-gray-50 border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                />
                                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <Search size={20} />
                                </button>
                            </form>

                            {['Home', 'Shop', 'New Arrivals', 'Brands', 'Contact'].map((item) => (
                                <Link
                                    key={item}
                                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                                    className="text-lg font-medium text-gray-800 hover:text-purple-600 py-2 border-b border-gray-100 last:border-0"
                                    onClick={toggleMenu}
                                >
                                    {item}
                                </Link>
                            ))}

                            <Link to="/wishlist" onClick={toggleMenu} className="flex items-center justify-between text-lg font-medium text-gray-800 hover:text-purple-600 py-2 border-b border-gray-100">
                                Wishlist
                                <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-1 rounded-md">
                                    {wishlistItems.length} items
                                </span>
                            </Link>

                            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-gray-100">
                                <Link to="/cart" onClick={toggleMenu} className="flex-1 flex justify-center items-center gap-2 bg-gray-50 border border-gray-200 py-3 rounded-xl font-medium text-gray-700">
                                    <ShoppingCart size={20} />
                                    Cart ({cartItems.reduce((acc: number, item: any) => acc + item.qty, 0)})
                                </Link>

                                {userInfo ? (
                                    <button onClick={logoutHandler} className="flex-1 flex justify-center items-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-medium shadow-md">
                                        <User size={20} />
                                        Logout
                                    </button>
                                ) : (
                                    <Link to="/login" onClick={toggleMenu} className="flex-1 flex justify-center items-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-medium shadow-md">
                                        <User size={20} />
                                        Sign In
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
