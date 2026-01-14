import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, Clock, ShoppingBag } from 'lucide-react';

const ComingSoonPage = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);

    // Set launch date to 3 days from now for demo purposes
    useEffect(() => {
        const launchDate = new Date();
        launchDate.setDate(launchDate.getDate() + 3);

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = launchDate.getTime() - now;

            if (distance < 0) {
                clearInterval(timer);
            } else {
                setTimeLeft({
                    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((distance % (1000 * 60)) / 1000)
                });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            // In a real app, send to backend
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden flex flex-col">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px] opacity-20 animate-pulse delay-1000"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 py-8 flex-1 flex flex-col justify-center items-center">
                <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={20} />
                    <span>Back to Store</span>
                </Link>

                <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
                    {/* Content Side */}
                    <div className="lg:w-1/2 text-center lg:text-left space-y-8">
                        <div>
                            <span className="inline-block py-1 px-3 rounded-full bg-purple-900/50 border border-purple-500/30 text-purple-300 text-xs font-bold tracking-wider mb-4">
                                COMING SOON
                            </span>
                            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                                The Future of Sound <br /> Is Almost Here.
                            </h1>
                            <p className="text-xl text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
                                Experience audio like never before with our revolutionary AI-powered noise-canceling headphones. Pre-order now to secure your exclusive launch discount.
                            </p>
                        </div>

                        {/* Countdown */}
                        <div className="flex justify-center lg:justify-start gap-4 md:gap-8">
                            {[
                                { label: 'Days', value: timeLeft.days },
                                { label: 'Hours', value: timeLeft.hours },
                                { label: 'Minutes', value: timeLeft.minutes },
                                { label: 'Seconds', value: timeLeft.seconds }
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center mb-2 shadow-xl">
                                        <span className="text-2xl md:text-3xl font-bold font-mono">{String(item.value).padStart(2, '0')}</span>
                                    </div>
                                    <span className="text-xs text-gray-500 uppercase tracking-widest">{item.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Subscription Form */}
                        {!isSubscribed ? (
                            <form onSubmit={handleSubscribe} className="max-w-md mx-auto lg:mx-0 relative">
                                <div className="relative group">
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                                    <div className="relative flex bg-gray-900 rounded-xl p-1 border border-gray-800">
                                        <input
                                            type="email"
                                            placeholder="Enter your email for updates"
                                            className="w-full bg-transparent text-white px-4 py-3 outline-none placeholder-gray-500"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="submit"
                                            className="bg-white text-gray-900 px-6 py-2 rounded-lg font-bold hover:bg-gray-200 transition-colors flex items-center gap-2"
                                        >
                                            Notify Me <Bell size={18} />
                                        </button>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 mt-2 text-center lg:text-left">
                                    Be the first to know when we launch. No spam, we promise.
                                </p>
                            </form>
                        ) : (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-xl flex items-center gap-3 max-w-md mx-auto lg:mx-0 animate-fadeIn">
                                <div className="p-1 bg-green-500 rounded-full text-gray-900">
                                    <Check size={16} />
                                </div>
                                <div>
                                    <span className="font-bold block">You're on the list!</span>
                                    <span className="text-sm opacity-80">We'll let you know as soon as the drop goes live.</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Image Side */}
                    <div className="lg:w-1/2 relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-indigo-500/20 rounded-full blur-3xl"></div>
                        <img
                            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Exclusive Product"
                            className="relative z-10 w-full max-w-lg mx-auto drop-shadow-2xl animate-float transform hover:scale-105 transition-transform duration-500"
                            style={{ animation: 'float 6s ease-in-out infinite' }}
                        />

                        {/* Floating Badges */}
                        <div className="absolute top-10 right-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl animate-float delay-700 shadow-xl">
                            <Clock className="text-purple-400 mb-1" />
                            <span className="font-bold text-lg">Limited Run</span>
                        </div>
                        <div className="absolute bottom-10 left-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl animate-float delay-1000 shadow-xl">
                            <ShoppingBag className="text-indigo-400 mb-1" />
                            <span className="font-bold text-lg">Pre-Order Only</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center py-6 text-gray-600 text-sm relative z-10 border-t border-gray-800">
                &copy; 2024 MERNLUXE. All rights reserved.
            </div>

            <style>{`
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                    100% { transform: translateY(0px); }
                }
            `}</style>
        </div>
    );
};

// Simple check icon for successful subscription state
const Check = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

export default ComingSoonPage;
