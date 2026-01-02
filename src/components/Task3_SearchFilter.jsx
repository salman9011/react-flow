import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { useDebounce } from '../hooks/useDebounce';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const fetchPosts = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
  return response.data;
};

const Task3_SearchFilter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error.message} />;

  const filteredPosts = posts?.filter(post =>
    post.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    post.body.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  return (
    <div className="task-container">
      <div className="task-header">
        <h2>Task 3: Search & Filter</h2>
        <p>Search through cached data with debounced input</p>
      </div>

      <div className="search-container">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search posts by title or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>
        <div className="search-results-info">
          Found {filteredPosts?.length || 0} results
          {debouncedSearchTerm && ` for "${debouncedSearchTerm}"`}
        </div>
      </div>

      <div className="cards-grid">
        {filteredPosts?.length > 0 ? (
          filteredPosts.map(post => (
            <div key={post.id} className="search-card">
              <div className="search-card-header">
                <span className="badge">Post #{post.id}</span>
              </div>
              <h3 className="search-card-title">{post.title}</h3>
              <p className="search-card-body">{post.body}</p>
            </div>
          ))
        ) : (
          <div className="no-results">
            <div className="no-results-icon">📭</div>
            <h3>No posts found</h3>
            <p>Try adjusting your search terms</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Task3_SearchFilter;