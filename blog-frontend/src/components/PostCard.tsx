import { Link } from 'react-router-dom';
import type { Post } from '../types';

interface Props {
  post: Post;
}

export function PostCard({ post }: Props) {
  return (
    <article className="post-card">
      {post.category && (
        <span className="post-card__category">{post.category.name}</span>
      )}
      <h2 className="post-card__title">
        <Link to={`/posts/${post.slug}`}>{post.title}</Link>
      </h2>
      {post.excerpt && <p className="post-card__excerpt">{post.excerpt}</p>}
      <div className="post-card__meta">
        <span>By {post.author.name}</span>
        {post.published_at && (
          <span>
            {new Date(post.published_at).toLocaleDateString('en-GB', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </span>
        )}
      </div>
    </article>
  );
}