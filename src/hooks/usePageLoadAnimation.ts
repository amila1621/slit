'use client';

import { useEffect, useState } from 'react';

interface UsePageLoadAnimationOptions {
  delay?: number;
  staggerDelay?: number;
  duration?: number;
}

export function usePageLoadAnimation(options: UsePageLoadAnimationOptions = {}) {
  const {
    delay = 0,
    duration = 800
  } = options;

  const [isLoaded, setIsLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
      // Show content after animation starts
      setTimeout(() => {
        setShowContent(true);
      }, duration / 2);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, duration]);

  return { isLoaded, showContent };
}

export function useStaggeredPageLoadAnimation(
  itemCount: number,
  options: UsePageLoadAnimationOptions = {}
) {
  const { delay = 0, staggerDelay = 100 } = options;
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(itemCount).fill(false));
  const [allLoaded, setAllLoaded] = useState(false);

  useEffect(() => {
    // Stagger the animation of items on page load
    for (let i = 0; i < itemCount; i++) {
      setTimeout(() => {
        setVisibleItems(prev => {
          const newState = [...prev];
          newState[i] = true;
          return newState;
        });
        
        // Mark all as loaded when last item is visible
        if (i === itemCount - 1) {
          setTimeout(() => setAllLoaded(true), 200);
        }
      }, delay + (i * staggerDelay));
    }
  }, [itemCount, delay, staggerDelay]);

  return { visibleItems, allLoaded };
}

// Hook for sequential section loading
export function useSequentialPageLoadAnimation() {
  const [currentSection, setCurrentSection] = useState(0);
  const [sectionsLoaded, setSectionsLoaded] = useState<boolean[]>([]);

  const triggerNextSection = () => {
    setSectionsLoaded(prev => {
      const newState = [...prev];
      newState[currentSection] = true;
      return newState;
    });
    setCurrentSection(prev => prev + 1);
  };

  const isSectionLoaded = (index: number) => {
    return sectionsLoaded[index] || false;
  };

  useEffect(() => {
    // Start with first section (same as triggerNextSection on mount, when currentSection is 0)
    const timer = setTimeout(() => {
      setSectionsLoaded(prev => {
        const newState = [...prev];
        newState[0] = true;
        return newState;
      });
      setCurrentSection(prev => prev + 1);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return { 
    triggerNextSection, 
    isSectionLoaded, 
    currentSection,
    sectionsLoaded 
  };
}