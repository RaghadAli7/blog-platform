import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { commentService } from '../../services/commentService';
import type { Comment } from '../../types';

type Filter = 'all' | 'pending' | 'approved' | 'spam';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function truncate(text: string, max = 80): string {
  return text.length > max ? text.slice(0, max) + '…' : text;
}

export function CommentsListPage() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    commentService
      .adminList()
      .then(setComments)
      .catch(() => setError('Failed to load comments.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === 'all' ? comments : comments.filter((c) => c.status === filter);

  const counts = {
    all: comments.length,
    pending: comments.filter((c) => c.status === 'pending').length,
    approved: comments.filter((c) => c.status === 'approved').length,
    spam: comments.filter((c) => c.status === 'spam').length,
  };

  const changeStatus = async (id: number, status: 'approved' | 'spam') => {
    try {
      const updated = await commentService.updateStatus(id, status);
      setComments((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: updated.status } : c))
      );
    } catch {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this comment? This cannot be undone.')) return;
    try {
      await commentService.delete(id);
      setComments((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert('Failed to delete the comment.');
    }
  };

  return (
    <div className="page">
      <div className="page__header">
        <h1 className="page__title">Comments</h1>
        <Link to="/admin/posts" className="btn btn--ghost">
          ← Back to Posts
        </Link>
      </div>

      <div className="filter-tabs">
        {(['all', 'pending', 'approved', 'spam'] as Filter[]).map((f) => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'filter-tab--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
          </button>
        ))}
      </div>

      {loading && <p className="page-loading">Loading...</p>}
      {error && <p className="page-error">{error}</p>}

      {!loading && filtered.length === 0 && (
        <p className="page-empty">No comments in this category.</p>
      )}

      {filtered.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Author</th>
              <th>Comment</th>
              <th>Post</th>
              <th>Status</th>
              <th>Date</th>
              <th className="admin-table__actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((comment) => (
              <tr key={comment.id}>
                <td>{comment.user.name}</td>
                <td className="admin-table__comment">
                  {truncate(comment.body)}
                </td>
                <td>
                  {comment.post ? (
                    <Link
                      to={`/posts/${comment.post.slug}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {truncate(comment.post.title, 30)}
                    </Link>
                  ) : (
                    '—'
                  )}
                </td>
                <td>
                  <span className={`status-badge status-badge--${comment.status}`}>
                    {comment.status}
                  </span>
                </td>
                <td>{formatDate(comment.created_at)}</td>
                <td className="admin-table__actions">
                  {comment.status !== 'approved' && (
                    <button
                      className="btn btn--small btn--success"
                      onClick={() => changeStatus(comment.id, 'approved')}
                    >
                      Approve
                    </button>
                  )}
                  {comment.status !== 'spam' && (
                    <button
                      className="btn btn--small"
                      onClick={() => changeStatus(comment.id, 'spam')}
                    >
                      Spam
                    </button>
                  )}
                  <button
                    className="btn btn--small btn--danger"
                    onClick={() => handleDelete(comment.id)}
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