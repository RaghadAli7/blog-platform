import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { commentService } from '../services/commentService';
import { useAuth } from '../context/AuthContext';
import type { Comment } from '../types';

interface Props {
  postId: number;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function CommentSection({ postId }: Props) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    commentService
      .list(postId)
      .then(setComments)
      .catch(() => setError('Failed to load comments.'))
      .finally(() => setLoading(false));
  }, [postId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;

    setSubmitting(true);
    setError(null);
    setNotice(null);

    try {
      const created = await commentService.create(postId, body.trim());
      setComments((prev) => [created, ...prev]);
      setBody('');
      setNotice('Your comment has been posted.');
    } catch {
      setError('Failed to post your comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this comment?')) return;
    try {
      await commentService.delete(id);
      setComments((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert('Failed to delete the comment.');
    }
  };

  const canDelete = (comment: Comment): boolean => {
    if (!user) return false;
    return comment.user.id === user.id || user.is_admin;
  };

  return (
    <section className="comments">
      <h2 className="comments__title">
        Comments {comments.length > 0 && `(${comments.length})`}
      </h2>

      {user ? (
        <form className="comments__form" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Add a comment</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              required
              placeholder="Share your thoughts..."
            />
          </label>
          {notice && <p className="form-success">{notice}</p>}
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button className="btn btn--primary" disabled={submitting || !body.trim()}>
              {submitting ? 'Posting...' : 'Post comment'}
            </button>
          </div>
        </form>
      ) : (
        <div className="comments__login-prompt">
          <p>
            <Link to="/login">Sign in</Link> to join the conversation.
          </p>
        </div>
      )}

      {loading && <p className="page-loading">Loading comments...</p>}

      {!loading && comments.length === 0 && (
        <p className="comments__empty">No comments yet. Be the first!</p>
      )}

      <ul className="comments__list">
        {comments.map((comment) => (
          <li key={comment.id} className="comment">
            <div className="comment__avatar">
              {initials(comment.user.name)}
            </div>
            <div className="comment__body">
              <header className="comment__header">
                <strong>{comment.user.name}</strong>
                <span className="comment__date">{formatDate(comment.created_at)}</span>
              </header>
              <p className="comment__text">{comment.body}</p>
            </div>
            {canDelete(comment) && (
              <button
                className="comment__delete"
                onClick={() => handleDelete(comment.id)}
                aria-label="Delete comment"
                title="Delete comment"
              >
                ×
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}