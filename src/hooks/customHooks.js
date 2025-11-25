/* Section 7: Custom Hooks */

import { useState, useEffect } from "react";

/**
 * useFetch - Custom hook for data fetching with loading and error states
 * Implements the pattern from Section 7.2
 */
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // AbortController is used to cancel the fetch on cleanup
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const json = await response.json();
        setData(json);
        setError(null);
      } catch (e) {
        // Ignore abort errors
        if (e.name !== "AbortError") {
          setError(e);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function: abort the fetch if the component unmounts or URL changes
    return () => {
      controller.abort();
    };
  }, [url]); // Re-run the effect if the URL prop changes

  return { data, loading, error };
};

/**
 * useLocalStorage - Custom hook for syncing state with localStorage
 * Implements the pattern from Section 7.3
 */
export const useLocalStorage = (key, defaultValue) => {
  // Get initial value from localStorage or use default
  const getInitialValue = () => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return defaultValue;
    }
  };

  // Use useState, initializing it with our new function
  const [storedValue, setStoredValue] = useState(getInitialValue);

  // Create a new "setter" function
  const setValue = (value) => {
    try {
      // Allow value to be a function (like useState's setter)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      // Update state
      setStoredValue(valueToStore);

      // Update localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  };

  // Return the useState-like tuple
  return [storedValue, setValue];
};
