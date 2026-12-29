import { useTheme } from '../context/ThemeContext.jsx';

export default function Header({ onRefresh, loading }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="People directory home"><span className="brand-mark">p</span> people directory</a>
      <div className="header-actions">
        <button className="button button-quiet" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          {theme === 'light' ? 'Dark theme' : 'Light theme'}
        </button>
        <button className="button button-dark" type="button" onClick={onRefresh} disabled={loading}>
          <span aria-hidden="true">?</span> {loading ? 'Loading�' : 'Refresh users'}
        </button>
      </div>
    </header>
  );
}
