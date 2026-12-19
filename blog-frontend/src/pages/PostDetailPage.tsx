import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { postService } from '../services/postService';
import type { Post } from '../types';
import { Helmet } from 'react-helmet-async';
import { CommentSection } from '../components/CommentSection';
export function PostDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    postService
      .get(slug)
      .then(setPost)
      .catch(() => setError('Post not found.'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p className="page-loading">Loading...</p>;
  if (error || !post) return <p className="page-error">{error ?? 'Post not found.'}</p>;

  return (

     <>
    <Helmet>
      <title>{post.title} — Blog Platform</title>
      <meta name="description" content={post.excerpt ?? post.title} />
    </Helmet>
    <article className="post-detail">
      <Link to="/" className="back-link">
        ← Back to all posts
      </Link>

      {post.category && (
        <span className="post-detail__category">{post.category.name}</span>
      )}

      <h1 className="post-detail__title">{post.title}</h1>

      <div className="post-detail__meta">
        <span>By {post.author.name}</span>
        {post.published_at && (
          <span>
            {new Date(post.published_at).toLocaleDateString('en-GB', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        )}
      </div>

      {post.excerpt && <p className="post-detail__excerpt">{post.excerpt}</p>}

      <div className="post-detail__body">
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </div>
      <CommentSection postId={post.id} />
    </article>
    </>
  );
}