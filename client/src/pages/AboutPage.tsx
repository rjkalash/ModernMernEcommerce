import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                Welcome to MERNLUXE, your number one source for all things tech and lifestyle. We're dedicated to giving you the very best of products, with a focus on quality, customer service, and uniqueness.
            </p>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">
                Founded in 2024, MERNLUXE has come a long way from its beginnings. When we first started out, our passion for "eco-friendly cleaning products" drove them to do tons of research, so that MERNLUXE can offer you the world's most advanced gadgets. We now serve customers all over the world, and are thrilled that we're able to turn our passion into our own website.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium">
                <ArrowLeft size={16} /> Back to Home
            </Link>
        </div>
    );
};

export default AboutPage;
