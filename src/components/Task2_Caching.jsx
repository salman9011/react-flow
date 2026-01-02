import React, { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const fetchPosts = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
  return response.data;
};

const Task2_Caching = () => {
  const queryClient = useQueryClient();
  const [useLocalStorage, setUseLocalStorage] = useState(false);

  const { data: posts, isLoading, error, refetch } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
    initialData: () => {
      if (useLocalStorage) {
        const cached = localStorage.getItem('cachedPosts');
        return cached ? JSON.parse(cached) : undefined;
      }
    },
  });

  useEffect(() => {
    if (useLocalStorage && posts) {
      localStorage.setItem('cachedPosts', JSON.stringify(posts));
    }
  }, [posts, useLocalStorage]);

  const handleRefresh = () => {
    queryClient.invalidateQueries(['posts']);
    if (useLocalStorage) {
      localStorage.removeItem('cachedPosts');
    }
    refetch();
  };

  const handleClearCache = () => {
    queryClient.clear();
    localStorage.removeItem('cachedPosts');
    refetch();
  };

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error.message} onRetry={refetch} />;

  return (
    <div className="task-container">
      <div className="task-header">
        <h2>Task 2: Data Caching with React Query</h2>
        <p>Data is cached to reduce unnecessary API calls</p>
      </div>

      <div className="controls-panel">
        <div className="control-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={useLocalStorage}
              onChange={(e) => setUseLocalStorage(e.target.checked)}
            />
            <span>Enable localStorage persistence</span>
          </label>
        </div>
        <div className="button-group">
          <button className="action-button primary" onClick={handleRefresh}>
            🔄 Refresh Data
          </button>
          <button className="action-button secondary" onClick={handleClearCache}>
            🗑️ Clear Cache
          </button>
        </div>
      </div>

      <div className="stats-panel">
        <div className="stat-card">
          <span className="stat-label">Total Posts</span>
          <span className="stat-value">{posts?.length || 0}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Cache Status</span>
          <span className="stat-value">✅ Cached</span>
        </div>
      </div>

      <div className="cards-container">
        {posts?.slice(0, 12).map(post => (
          <div key={post.id} className="post-card">
            <div className="post-card-header">
              <span className="post-id">#{post.id}</span>
            </div>
            <h3 className="post-title">{post.title}</h3>
            <p className="post-body">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task2_Caching;