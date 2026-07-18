'use client';

import { useState, useEffect, forwardRef } from 'react';
import type { Language } from '@/types/database';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  company: string;
}

interface TestimonialSliderProps {
  isVisible: boolean;
  language: Language;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Silt Digital understood our values from day one. They didn't try to change who we are - they helped us express it better online.",
    author: "Jukka Manner",
    title: "CEO",
    company: "Nordic Consulting"
  },
  {
    id: 2,
    quote: "The technical quality is exceptional, but what sets them apart is their deep understanding of local business culture.",
    author: "Sanna Korhonen",
    title: "Founder",
    company: "Helsinki Designs"
  },
  {
    id: 3,
    quote: "Our website conversion increased by 300% within the first month. Silt Digital knows how to turn visitors into customers.",
    author: "Mikko Virtanen",
    title: "Marketing Director",
    company: "TechFlow Solutions"
  },
  {
    id: 4,
    quote: "Finally, a digital agency that speaks our language - both literally and culturally. They understand our business needs.",
    author: "Elina Hakkarainen",
    title: "Co-founder",
    company: "Aurora Analytics"
  }
];

export const TestimonialSlider = forwardRef<HTMLDivElement, TestimonialSliderProps>(
  ({ isVisible, language }, ref) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDesktop, setIsDesktop] = useState(false);

    // Check if desktop view
    useEffect(() => {
      const checkDesktop = () => {
        setIsDesktop(window.innerWidth >= 768);
      };
      
      checkDesktop();
      window.addEventListener('resize', checkDesktop);
      
      return () => window.removeEventListener('resize', checkDesktop);
    }, []);

    // Auto-slide functionality
    useEffect(() => {
      const interval = setInterval(() => {
        const maxIndex = isDesktop 
          ? testimonials.length - 2  // Can show up to last 2 testimonials
          : testimonials.length - 1; // Can show up to last testimonial
        
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
      }, 5000);

      return () => clearInterval(interval);
    }, [isDesktop]);


    const goToSlide = (index: number) => {
      setCurrentIndex(index);
    };

    const getTotalSlides = () => {
      return isDesktop ? testimonials.length - 1 : testimonials.length;
    };


    const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
      <div className="bg-white rounded-lg p-6 shadow-lg h-full flex flex-col">
        <blockquote className="text-gray-700 mb-4 italic flex-grow">
          "{testimonial.quote}"
        </blockquote>
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-semibold text-sm">
              {testimonial.author.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-semibold text-gray-900">{testimonial.author}</p>
            <p className="text-sm text-gray-600">{testimonial.title}, {testimonial.company}</p>
          </div>
        </div>
      </div>
    );

    return (
      <div 
        ref={ref} 
        className={`mt-16 transition-all duration-800 ease-out ${
          isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-12'
        }`}
      >
        {/* Slider Container */}
        <div className="relative overflow-hidden p-8">
          {/* Testimonials Slider */}
          <div className="relative">
            {/* Overlay gradients for left and right edges only */}
            <div className="absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />
            
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: isDesktop 
                  ? `translateX(calc(-${currentIndex} * (100% / 2)))` // Move by one testimonial width (50% of container)
                  : `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id}
                  className="flex-shrink-0 px-4"
                  style={{ 
                    width: isDesktop ? '50%' : '100%'  // Desktop: 50% (shows 2), Mobile: 100% (shows 1)
                  }}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: getTotalSlides() }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentIndex
                  ? 'bg-blue-600'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    );
  }
);

TestimonialSlider.displayName = 'TestimonialSlider';