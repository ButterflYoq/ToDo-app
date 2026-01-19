import { useTheme } from '../hooks/useTheme';

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header>
      <h1>My website ...</h1>
      <div className="theme-switch-wrapper">
        <span>☀️</span>
        <label className="theme-switch" htmlFor="checkbox">
            {/*<span className="sr-only">Переключить тему</span>*/}
          <input
            type="checkbox"
            id="checkbox"
            checked={theme === 'dark'}
            onChange={toggle}
          />
          <div className="slider round"></div>
        </label>
        <span>🌙</span>
      </div>
    </header>
  );
}
