export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>© {new Date().getFullYear()} Blog Platform. All rights reserved.</p>
        <p className="footer__legal">
          Built with React + TypeScript + Laravel. GDPR-aware.
        </p>
      </div>
    </footer>
  );
}