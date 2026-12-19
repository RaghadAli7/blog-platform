import { useEffect, useState } from 'react';
import { postService } from '../services/postService';
import { PostCard } from '../components/PostCard';
import type { Post } from '../types';
import { Helmet } from 'react-helmet-async';
export function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    postService
      .list()
      .then((res) => setPosts(res.data))
      .catch(() => setError('Failed to load posts. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
    <Helmet>
  <title>Blog Platform — Insights, stories, and ideas</title>
  <meta
    name="description"
    content="A modern blog platform built with React, TypeScript, and Laravel."
  />
</Helmet>
    <div className="page">
      <section className="hero">
        <h1 className="hero__title">Insights, stories, and ideas</h1>
        <p className="hero__subtitle">
          A modern blog platform built with React, TypeScript, and Laravel.
        </p>
      </section>

      {loading && <p className="page-loading">Loading posts...</p>}
      {error && <p className="page-error">{error}</p>}

      {!loading && !error && posts.length === 0 && (
        <p className="page-empty">No posts published yet.</p>
      )}

      <div className="post-grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
    </>
  );
}