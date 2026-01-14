import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsPage = () => {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms of Service</h1>
            <div className="prose max-w-none text-gray-600">
                <p className="mb-4">Welcome to MERNLUXE!</p>
                <p className="mb-4">These terms and conditions outline the rules and regulations for the use of MERNLUXE's Website.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Cookies</h2>
                <p className="mb-4">We employ the use of cookies. By accessing MERNLUXE, you agreed to use cookies in agreement with the MERNLUXE's Privacy Policy.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">License</h2>
                <p className="mb-4">Unless otherwise stated, MERNLUXE and/or its licensors own the intellectual property rights for all material on MERNLUXE. All intellectual property rights are reserved.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Hyperlinking to our Content</h2>
                <p className="mb-4">The following organizations may link to our Website without prior written approval: Government agencies; Search engines; News organizations;</p>
            </div>
            <div className="mt-8">
                <Link to="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium">
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>
        </div>
    );
};

export default TermsPage;
