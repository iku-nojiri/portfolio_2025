import { useState, useEffect } from 'react';

export function useFetchData(url: string): any {
  const [data, setData] = useState([]);

  async function fetchData() {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`${res.status} : Unable to get data`);
      }
      const fetchedData = await res.json();
      setData(fetchedData);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return data;
}
