import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPage = () => {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
            <div className="prose max-w-none text-gray-600">
                <p className="mb-4">At MERNLUXE, accessible from https://mernluxe.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by MERNLUXE and how we use it.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Log Files</h2>
                <p className="mb-4">MERNLUXE follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Cookies and Web Beacons</h2>
                <p className="mb-4">Like any other website, MERNLUXE uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Privacy Policies</h2>
                <p className="mb-4">You may consult this list to find the Privacy Policy for each of the advertising partners of MERNLUXE.</p>
            </div>
            <div className="mt-8">
                <Link to="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium">
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>
        </div>
    );
};

export default PrivacyPage;
