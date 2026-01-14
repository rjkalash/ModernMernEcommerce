import { Link } from 'react-router-dom';
import { Package, ShoppingBag, Users, DollarSign } from 'lucide-react';
import { useGetDashboardStatsQuery } from '../../slices/ordersApiSlice';

const AdminDashboardPage = () => {
    const { data: statsData, isLoading, error } = useGetDashboardStatsQuery({});

    const menuItems = [
        { title: 'Manage Products', description: 'Create, edit, and delete products', link: '/admin/productlist', icon: Package },
        { title: 'Manage Orders', description: 'View and process customer orders', link: '/admin/orderlist', icon: ShoppingBag },
        { title: 'Manage Users', description: 'View and manage user accounts', link: '/admin/userlist', icon: Users },
    ];

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-red-50 text-red-500 p-4 rounded-xl">
                    Error loading dashboard stats: {(error as any)?.data?.message || (error as any).error}
                </div>
            </div>
        );
    }

    const stats = [
        {
            label: 'Total Sales',
            value: `$${statsData?.totalSales?.toFixed(2) || '0.00'}`,
            icon: DollarSign,
            color: 'text-green-600',
            bg: 'bg-green-100'
        },
        {
            label: 'Total Orders',
            value: statsData?.ordersCount || 0,
            icon: ShoppingBag,
            color: 'text-blue-600',
            bg: 'bg-blue-100'
        },
        {
            label: 'Total Products',
            value: statsData?.productsCount || 0,
            icon: Package,
            color: 'text-purple-600',
            bg: 'bg-purple-100'
        },
        {
            label: 'Total Customers',
            value: statsData?.usersCount || 0,
            icon: Users,
            color: 'text-orange-600',
            bg: 'bg-orange-100'
        },
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className={`p-4 rounded-full ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-6">Prompts Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {menuItems.map((item) => (
                    <Link
                        key={item.title}
                        to={item.link}
                        className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:-translate-y-1 group"
                    >
                        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
                            <item.icon size={32} className="text-gray-600 group-hover:text-purple-600 transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-500">{item.description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboardPage;
