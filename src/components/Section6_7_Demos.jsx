/* Section 6 & 7: Custom Hooks Demo Pages */

import { useTheme } from "../contexts/AppContext";
import { useFetch, useLocalStorage } from "../hooks/customHooks";
import { useState } from "react";

/**
 * Section 7.2: useFetch Demo
 */
export const FetchDemo = () => {
  const [url, setUrl] = useState(
    "https://jsonplaceholder.typicode.com/users/1"
  );
  const { data, loading, error } = useFetch(url);

  return (
    <div className="page">
      <h2>Section 7: Custom Hook - useFetch</h2>

      <div className="controls">
        <button
          onClick={() => setUrl("https://jsonplaceholder.typicode.com/users/1")}
        >
          User 1
        </button>
        <button
          onClick={() => setUrl("https://jsonplaceholder.typicode.com/users/2")}
        >
          User 2
        </button>
        <button
          onClick={() => setUrl("https://jsonplaceholder.typicode.com/users/3")}
        >
          User 3
        </button>
      </div>

      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">Error: {error.message}</div>}
      {data && (
        <div className="data-display">
          <h3>{data.name}</h3>
          <p>Email: {data.email}</p>
          <p>Phone: {data.phone}</p>
          <p>Website: {data.website}</p>
        </div>
      )}

      <div className="note">
        <p>✅ This demonstrates the useFetch custom hook</p>
        <p>
          Features: automatic loading state, error handling, cleanup with
          AbortController
        </p>
      </div>
    </div>
  );
};

/**
 * Section 7.3: useLocalStorage Demo
 */
export const LocalStorageDemo = () => {
  const [name, setName] = useLocalStorage("userName", "");
  const [theme, setTheme] = useLocalStorage("userTheme", "light");
  const [count, setCount] = useLocalStorage("counter", 0);

  return (
    <div className="page">
      <h2>Section 7: Custom Hook - useLocalStorage</h2>

      <div className="form-group">
        <label>Name (persisted in localStorage):</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <p>Stored value: {name}</p>
      </div>

      <div className="form-group">
        <label>Theme Preference:</label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
        <p>Stored theme: {theme}</p>
      </div>

      <div className="form-group">
        <label>Counter:</label>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <p>Count: {count}</p>
      </div>

      <div className="note">
        <p>✅ This demonstrates the useLocalStorage custom hook</p>
        <p>All values persist across page refreshes!</p>
        <p>Try refreshing the page - your data will still be here.</p>
      </div>
    </div>
  );
};

/**
 * Section 6: Theme Toggle Demo using Context
 */
export const ThemeDemo = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`page theme-demo theme-${theme}`}>
      <h2>Section 6: Context API - Theme</h2>
      <p>
        Current theme: <strong>{theme}</strong>
      </p>
      <button onClick={toggleTheme}>
        Toggle to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
      <div className="note">
        <p>✅ This demonstrates the Context API with useContext hook</p>
        <p>Theme state is shared globally without prop drilling</p>
      </div>
    </div>
  );
};
