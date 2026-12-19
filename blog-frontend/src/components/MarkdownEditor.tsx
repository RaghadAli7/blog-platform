import ReactMarkdown from 'react-markdown';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function MarkdownEditor({ value, onChange }: Props) {
  return (
    <div className="markdown-editor">
      <div className="markdown-editor__pane">
        <label htmlFor="markdown-input">Markdown</label>
        <textarea
          id="markdown-input"
          className="markdown-editor__textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={18}
          placeholder="# Your article title&#10;&#10;Write your content here..."
        />
      </div>

      <div className="markdown-editor__pane">
        <label>Preview</label>
        <div className="markdown-editor__preview">
          {value.trim() ? (
            <ReactMarkdown>{value}</ReactMarkdown>
          ) : (
            <p className="markdown-editor__empty">Nothing to preview yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}