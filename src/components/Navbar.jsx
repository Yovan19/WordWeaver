export default function Navbar({ theme, onThemeChange }) {
  const isDark = theme === 'dark';

  return (
    <header className="site-header">
      <a className="brand" href="#workspace" aria-label="WordWeaver home">
        <span className="brand__mark" aria-hidden="true">W</span>
        <span>WordWeaver</span>
      </a>
      <label className="theme-toggle">
        <span className="theme-toggle__label">Dark mode</span>
        <input type="checkbox" checked={isDark} onChange={onThemeChange} />
        <span className="theme-toggle__track" aria-hidden="true"><span /></span>
      </label>
    </header>
  );
}
