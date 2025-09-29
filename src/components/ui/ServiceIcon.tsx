'use client';

import React from 'react';

interface ServiceIconProps {
  iconSvg: string;
  className?: string;
  animated?: boolean;
}

export function ServiceIcon({ iconSvg, className = "w-8 h-8", animated = false }: ServiceIconProps) {
  // Parse the SVG string to create a React element
  const createIcon = (svgString: string) => {
    // Extract the path data from the SVG string
    const pathMatch = svgString.match(/d="([^"]*)"/);
    const strokeWidthMatch = svgString.match(/strokeWidth=\{(\d+)\}/);
    
    if (!pathMatch) return null;
    
    const pathData = pathMatch[1];
    const strokeWidth = strokeWidthMatch ? parseInt(strokeWidthMatch[1]) : 2;
    
    const animationClass = animated ? 'animate-bounce-slow' : '';
    
    return (
      <>
        <style jsx>{`
          @keyframes bounce-slow {
            0%, 100% {
              transform: translateY(0);
              animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
            }
            50% {
              transform: translateY(-8px);
              animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
            }
          }
          @keyframes pulse-gentle {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.8;
            }
          }
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-4px);
            }
          }
          @keyframes glow {
            0%, 100% {
              filter: drop-shadow(0 0 2px currentColor);
            }
            50% {
              filter: drop-shadow(0 0 8px currentColor);
            }
          }
          .animate-bounce-slow {
            animation: bounce-slow 3s infinite;
          }
          .animate-pulse-gentle {
            animation: pulse-gentle 2s ease-in-out infinite;
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          .animate-glow {
            animation: glow 2s ease-in-out infinite;
          }
        `}</style>
        <svg 
          className={`${className} ${animated ? 'animate-float group-hover:animate-glow' : ''} transition-all duration-300`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={strokeWidth} 
            d={pathData}
            className={animated ? 'animate-pulse-gentle' : ''}
          />
        </svg>
      </>
    );
  };

  return <>{createIcon(iconSvg)}</>;
}