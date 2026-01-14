import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { name, email, subject, message } = formData;

        // Construct the WhatsApp message
        const whatsappMessage = `*New Contact Form Submission*\n\n` +
            `*Name:* ${name}\n` +
            `*Email:* ${email}\n` +
            `*Subject:* ${subject}\n` +
            `*Message:* ${message}`;

        const phoneNumber = '917984604116';
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        // Show success state
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header / Hero */}
            <div className="bg-gray-900 text-white py-20 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900/40 to-transparent"></div>
                <div className="container mx-auto text-center relative z-10">
                    <span className="text-purple-400 font-bold tracking-widest text-sm uppercase mb-3 block animate-fadeIn">Get in Touch</span>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Contact Us</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
                        We'd love to hear from you. Whether you have a question about our products, pricing, or just want to say hi.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-10 relative z-20 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="glass p-8 rounded-2xl flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg mb-1">Talk to us</h3>
                                <p className="text-gray-500 mb-2 text-sm">Our friendly team is here to help.</p>
                                <a href="tel:+15550000000" className="text-purple-600 font-semibold hover:underline">+1 (555) 000-0000</a>
                            </div>
                        </div>

                        <div className="glass p-8 rounded-2xl flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg mb-1">Email support</h3>
                                <p className="text-gray-500 mb-2 text-sm">We'll respond within 24 hours.</p>
                                <a href="mailto:support@mernluxe.com" className="text-blue-600 font-semibold hover:underline">support@mernluxe.com</a>
                            </div>
                        </div>

                        <div className="glass p-8 rounded-2xl flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="bg-green-100 p-3 rounded-xl text-green-600">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg mb-1">Visit us</h3>
                                <p className="text-gray-500 mb-2 text-sm">Come say hello at our HQ.</p>
                                <address className="text-gray-700 not-italic font-medium">
                                    123 Innovation Dr.<br />
                                    Tech City, TC 90210
                                </address>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 relative overflow-hidden">
                            {isSubmitted ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 animate-fadeIn">
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                        <Send size={40} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                                    <p className="text-gray-500 text-lg mb-8 max-w-sm text-center">
                                        Thanks for reaching out. We'll get back to you as soon as possible.
                                    </p>
                                    <button
                                        onClick={() => setIsSubmitted(false)}
                                        className="btn-primary bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-xl shadow-none"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : null}

                            <div className="flex items-center gap-3 mb-8">
                                <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                                    <MessageSquare size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">Send us a message</h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-semibold text-gray-700 ml-1">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-medium"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">Your Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-medium"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-semibold text-gray-700 ml-1">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        required
                                        className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-medium"
                                        placeholder="How can we help?"
                                        value={formData.subject}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-semibold text-gray-700 ml-1">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-medium resize-none"
                                        placeholder="Tell us what you need..."
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <button type="submit" className="w-full btn-primary py-4 text-lg shadow-xl shadow-purple-200">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
