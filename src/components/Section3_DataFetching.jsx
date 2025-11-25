/* Section 3: Advanced Data Fetching with axios */

import { useState, useEffect } from "react";
import axios from "axios";

/**
 * UserList - Demonstrates data fetching with axios
 * Section 3.2: Implementing Robust Data Flow
 */
export const UserList = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // axios automatically parses JSON and handles errors
        const { data: response } = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setData(response);
        setError(null);
      } catch (error) {
        console.error("Error fetching users:", error.message);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty array = run once on mount

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">Error: {error.message}</div>;
  }

  return (
    <div className="user-list">
      <h3>User List (axios)</h3>
      <ul>
        {data &&
          data.slice(0, 5).map((user) => (
            <li key={user.id}>
              {user.name} - {user.email}
            </li>
          ))}
      </ul>
    </div>
  );
};

/**
 * PostList - Demonstrates native fetch API comparison
 * Section 3.1: fetch vs axios comparison
 */
export const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        // fetch requires manual error checking
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // fetch requires manual JSON parsing
        const data = await response.json();
        setPosts(data);
        setError(null);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <div>Loading posts...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="post-list">
      <h3>Post List (native fetch)</h3>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body.substring(0, 100)}...</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

/**
 * DataFetchingComparison - Shows both patterns side by side
 */
export const DataFetchingComparison = () => {
  return (
    <div className="data-fetching-comparison">
      <h2>Section 3: Data Fetching Comparison</h2>
      <div className="comparison-grid">
        <div className="comparison-item">
          <UserList />
          <p className="note">
            ✅ axios: Auto JSON parse, better error handling
          </p>
        </div>
        <div className="comparison-item">
          <PostList />
          <p className="note">
            ⚠️ fetch: Manual JSON parse, manual error check
          </p>
        </div>
      </div>
    </div>
  );
};
