import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: "Summer Collection 2024",
        subtitle: "Experience the perfect blend of style and comfort.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        cta: "Shop Collection",
        link: "/shop",
        color: "from-pink-500 to-rose-500"
    },
    {
        id: 2,
        title: "Premium Electronics",
        subtitle: "Upgrade your life with the latest tech gadgets.",
        image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        cta: "Discover Tech",
        link: "/shop?category=Electronics",
        color: "from-purple-600 to-indigo-600"
    },
    {
        id: 3,
        title: "Next Gen Audio",
        subtitle: "Experience sound like never before. AI-powered noise cancellation.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        cta: "Pre-order Now",
        link: "/coming-soon",
        color: "from-blue-500 to-cyan-500"
    }
];

const Hero = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative h-[600px] w-full overflow-hidden mb-12 group">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${index === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
                        }`}
                    style={{ zIndex: index === current ? 10 : 0 }}
                >
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0 bg-black/40 z-10"></div>
                    <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover object-center scale-105 transition-transform duration-[20000ms] ease-linear"
                        style={{ transform: index === current ? 'scale(1.1)' : 'scale(1)' }}
                    />

                    {/* Content */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-4">
                        <div className="max-w-3xl transform transition-all duration-1000 translate-y-0 opacity-100">
                            <span className={`inline-block py-1 px-3 rounded-full bg-gradient-to-r ${slide.color} text-white text-xs font-bold tracking-wider mb-4 animate-fadeIn`}>
                                LIMITED EDITION
                            </span>
                            <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
                                {slide.title}
                            </h1>
                            <p className="text-lg md:text-2xl text-gray-100 mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
                                {slide.subtitle}
                            </p>
                            <Link
                                to={slide.link}
                                className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-xl"
                            >
                                {slide.cta}
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Buttons */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronLeft size={32} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/10 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronRight size={32} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === current ? 'bg-white w-10' : 'bg-white/50 hover:bg-white/80'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Hero;
