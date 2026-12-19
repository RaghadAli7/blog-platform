import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { postService, type PostPayload } from '../../services/postService';
import { categoryService } from '../../services/categoryService';
import { MarkdownEditor } from '../../components/MarkdownEditor';
import type { Category } from '../../types';

export function PostFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [publishedAt, setPublishedAt] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    categoryService.list().then(setCategories).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    // Reuse the same public endpoint; returns full post by slug.
    // We need the numeric ID — fetch by iterating list is avoided by using our admin endpoint.
    // Simpler: fetch the list and find it. For a small app this is fine.
    postService.list().then((res) => {
      const found = res.data.find((p) => p.id === Number(id));
      if (!found) return;
      setTitle(found.title);
      setSlug(found.slug);
      setExcerpt(found.excerpt ?? '');
      setBody(found.body);
      setCategoryId(found.category ? String(found.category.id) : '');
      setPublishedAt(
        found.published_at ? found.published_at.slice(0, 16) : ''
      );
    });
  }, [id, isEdit]);

  const slugify = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!isEdit || !slug) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const payload: PostPayload = {
      title,
      slug,
      excerpt: excerpt || null,
      body,
      category_id: categoryId ? Number(categoryId) : null,
      published_at: publishedAt ? new Date(publishedAt).toISOString() : null,
    };

    try {
      if (isEdit) {
        await postService.update(Number(id), payload);
      } else {
        await postService.create(payload);
      }
      navigate('/admin/posts');
    } catch {
      setError('Failed to save the post. Please check the fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page__title">{isEdit ? 'Edit Post' : 'New Post'}</h1>

      {error && <p className="form-error">{error}</p>}

      <form className="post-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            required
          />
        </label>

        <label className="form-field">
          <span>Slug</span>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
          />
        </label>

        <label className="form-field">
          <span>Excerpt</span>
          <textarea
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            rows={2}
          />
        </label>

        <label className="form-field">
          <span>Category</span>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">— None —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span>Publish date</span>
          <input
            type="datetime-local"
            value={publishedAt}
            onChange={(e) => setPublishedAt(e.target.value)}
          />
        </label>

        <div className="form-field">
          <span>Content</span>
          <MarkdownEditor value={body} onChange={setBody} />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => navigate('/admin/posts')}
          >
            Cancel
          </button>
          <button className="btn btn--primary" disabled={submitting}>
            {submitting ? 'Saving...' : isEdit ? 'Update Post' : 'Create Post'}
          </button>
        </div>
      </form>
    </div>
  );
}