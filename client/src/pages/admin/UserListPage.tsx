import { useGetUsersQuery, useDeleteUserMutation } from '../../slices/usersApiSlice';
import { Trash2, Shield, ShieldOff, Mail, User } from 'lucide-react';
import { toast } from 'react-toastify';

const UserListPage = () => {
    const { data: users, isLoading, error, refetch } = useGetUsersQuery({});

    const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();

    const deleteHandler = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(id);
                toast.success('User deleted');
                refetch();
            } catch (err: any) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {(error as any)?.data?.message || (error as any).error}</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Users</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">NAME</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">EMAIL</th>
                            <th className="py-4 px-6 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ADMIN</th>
                            <th className="py-4 px-6 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.map((user: any) => (
                            <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                                <td className="py-4 px-6 text-sm text-gray-500 font-mono">{user._id.substring(0, 8)}...</td>
                                <td className="py-4 px-6 text-sm font-medium text-gray-900">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                            <User size={14} />
                                        </div>
                                        {user.name}
                                    </div>
                                </td>
                                <td className="py-4 px-6 text-sm text-gray-600">
                                    <a href={`mailto:${user.email}`} className="flex items-center gap-1 hover:text-purple-600 transition-colors">
                                        <Mail size={14} />
                                        {user.email}
                                    </a>
                                </td>
                                <td className="py-4 px-6 text-sm">
                                    {user.isAdmin ? (
                                        <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full text-xs font-medium">
                                            <Shield size={12} /> Admin
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full text-xs font-medium">
                                            <ShieldOff size={12} /> User
                                        </span>
                                    )}
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <button
                                        className="text-red-500 hover:text-red-700 transition-colors disabled:opacity-50 p-2 rounded-full hover:bg-red-50"
                                        onClick={() => deleteHandler(user._id)}
                                        disabled={loadingDelete || user.isAdmin}
                                        title={user.isAdmin ? "Cannot delete admin" : "Delete user"}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserListPage;
