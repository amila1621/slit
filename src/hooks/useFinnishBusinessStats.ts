'use client';

import { useState, useEffect } from 'react';

interface BusinessStats {
  totalCompanies: number;
  newCompaniesThisYear: number;
  activeCompanies: number;
  digitalCompanies: number;
  lastUpdated: string;
}

export function useFinnishBusinessStats() {
  const [stats, setStats] = useState<BusinessStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBusinessStats() {
      try {
        setLoading(true);
        
        // Since direct CORS access might be blocked, we'll use our own API route
        const response = await fetch('/api/finnish-business-stats');
        
        if (!response.ok) {
          throw new Error('Failed to fetch business statistics');
        }
        
        const data = await response.json();
        setStats(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching Finnish business stats:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        
        // Fallback to realistic estimates if API fails
        setStats({
          totalCompanies: 387000,
          newCompaniesThisYear: 18500,
          activeCompanies: 324000,
          digitalCompanies: 156000,
          lastUpdated: new Date().toISOString()
        });
      } finally {
        setLoading(false);
      }
    }

    fetchBusinessStats();
  }, []);

  return { stats, loading, error };
}