import { useEffect, useState } from 'react';

// Fetches JSON and keeps loading, error, and data state together for reuse.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status}).`);
        const result = await response.json();
        setData(result);
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') setError(fetchError.message || 'Something went wrong while fetching data.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchData();
    // Cancel this request if the component unmounts or its URL changes.
    return () => controller.abort();
  }, [url, requestNumber]);

  const refetch = () => setRequestNumber((number) => number + 1);
  return { data, loading, error, refetch };
}
