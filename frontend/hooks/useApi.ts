'use client';

import { useState, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

interface UseApiOptions {
  throwOnError?: boolean;
}

export function useApi<T = any>(
  url: string,
  options?: UseApiOptions
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiClient.get<T>(url, options);
      setData(result);
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
      if (options?.throwOnError) throw error;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  const mutate = useCallback(
    async (method: 'POST' | 'PUT' | 'PATCH' | 'DELETE', body?: any) => {
      try {
        setLoading(true);
        setError(null);
        let result: T;

        if (method === 'POST') {
          result = await apiClient.post<T>(url, body, options);
        } else if (method === 'PUT') {
          result = await apiClient.put<T>(url, body, options);
        } else if (method === 'PATCH') {
          result = await apiClient.patch<T>(url, body, options);
        } else {
          result = await apiClient.delete<T>(url, options);
        }

        setData(result);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        if (options?.throwOnError) throw error;
      } finally {
        setLoading(false);
      }
    },
    [url, options]
  );

  return {
    data,
    loading,
    error,
    fetch,
    mutate,
  };
}
