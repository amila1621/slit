'use client';

import { useEffect, useState } from 'react';

interface PageLoadAnimationProps {
  children: React.ReactNode;
  showLoader?: boolean;
  minLoadTime?: number;
}

export function PageLoadAnimation({ 
  children, 
  showLoader = true, 
  minLoadTime = 1000 
}: PageLoadAnimationProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [shouldShowContent, setShouldShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Small delay before showing content for smooth transition
      setTimeout(() => {
        setShouldShowContent(true);
      }, 100);
    }, minLoadTime);

    return () => clearTimeout(timer);
  }, [minLoadTime]);

  if (isLoading && showLoader) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        <div className="text-center">
          {/* Main loader animation */}
          <div className="relative mb-8">
            {/* Outer ring */}
            <div className="w-20 h-20 border-4 border-gray-200 rounded-full animate-pulse"></div>
            {/* Inner spinning ring */}
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-transparent border-t-blue-800 rounded-full animate-spin"></div>
            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-800 rounded-full animate-pulse"></div>
          </div>
          
          {/* Loading text with typing effect */}
          <div className="text-blue-800 font-semibold text-lg mb-2">
            <span className="inline-block animate-pulse">Connect</span>
          </div>
          <div className="text-gray-600 text-sm">
            <span className="inline-block animate-pulse animation-delay-200">Loading your story...</span>
          </div>
          
          {/* Progress indicator */}
          <div className="w-32 h-1 bg-gray-200 rounded-full mx-auto mt-6">
            <div className="h-full bg-blue-800 rounded-full animate-loading-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`transition-all duration-700 ease-out ${
        shouldShowContent 
          ? 'opacity-100 transform translate-y-0' 
          : 'opacity-0 transform translate-y-4'
      }`}
    >
      {children}
    </div>
  );
}

// Component for individual section loading animation
interface SectionLoadAnimationProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
}

export function SectionLoadAnimation({ 
  children, 
  delay = 0, 
  className = '',
  direction = 'up'
}: SectionLoadAnimationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const getTransformClass = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up':
          return 'opacity-0 transform translate-y-8';
        case 'down':
          return 'opacity-0 transform -translate-y-8';
        case 'left':
          return 'opacity-0 transform translate-x-8';
        case 'right':
          return 'opacity-0 transform -translate-x-8';
        case 'scale':
          return 'opacity-0 transform scale-95';
        default:
          return 'opacity-0 transform translate-y-8';
      }
    }
    return 'opacity-100 transform translate-y-0 translate-x-0 scale-100';
  };

  return (
    <div 
      className={`transition-all duration-800 ease-out ${getTransformClass()} ${className}`}
    >
      {children}
    </div>
  );
}