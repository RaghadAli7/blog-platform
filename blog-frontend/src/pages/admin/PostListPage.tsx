import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../../services/postService';
import type { Post } from '../../types';

export function PostListPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    postService
      .list()
      .then((res) => setPosts(res.data))
      .catch(() => setError('Failed to load posts.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    try {
      await postService.remove(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert('Failed to delete the post.');
    }
  };

  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Posts</h1>
        <Link to="/admin/posts/new" className="btn btn--primary">
          + New Post
        </Link>
      </div>

      {loading && <p className="page-loading">Loading...</p>}
      {error && <p className="page-error">{error}</p>}

      {!loading && posts.length === 0 && (
        <p className="page-empty">No posts yet. Create your first one.</p>
      )}

      {posts.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Published</th>
              <th className="admin-table__actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{post.author.name}</td>
                <td>{post.category?.name ?? '—'}</td>
                <td>
                  {post.published_at
                    ? new Date(post.published_at).toLocaleDateString('en-GB')
                    : '—'}
                </td>
                <td className="admin-table__actions">
                  <Link to={`/admin/posts/${post.id}/edit`} className="btn btn--small">
                    Edit
                  </Link>
                  <button
                    className="btn btn--small btn--danger"
                    onClick={() => handleDelete(post.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}