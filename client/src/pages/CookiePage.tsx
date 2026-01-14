import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const CookiePage = () => {
    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Cookie Policy</h1>
            <div className="prose max-w-none text-gray-600">
                <p className="mb-4">This is the Cookie Policy for MERNLUXE, accessible from https://mernluxe.com.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">What Are Cookies</h2>
                <p className="mb-4">As is common practice with almost all professional websites this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">How We Use Cookies</h2>
                <p className="mb-4">We use cookies for a variety of reasons detailed below. Unfortunately in most cases there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site.</p>
                <h2 className="text-xl font-bold text-gray-800 mt-6 mb-3">Disabling Cookies</h2>
                <p className="mb-4">You can prevent the setting of cookies by adjusting the settings on your browser (see your browser Help for how to do this).</p>
            </div>
            <div className="mt-8">
                <Link to="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium">
                    <ArrowLeft size={16} /> Back to Home
                </Link>
            </div>
        </div>
    );
};

export default CookiePage;
