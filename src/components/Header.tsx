import { useEffect, useRef, useState } from 'react';
import { navItems } from '../data/content';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = menuRef.current?.querySelector<HTMLElement>('a');
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const menuFocusable = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? [],
      );
      const focusable = [menuButtonRef.current, ...menuFocusable].filter(
        (element): element is HTMLElement => element !== null,
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${compact ? ' is-compact' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label="САУФ-Групп — на главную" onClick={closeMenu}>
          <span className="brand__strong">САУФ</span>
          <span className="brand__light">-Групп</span>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`desktop-nav__link${
                activeSection === item.id ? ' is-active' : ''
              }`}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="button button--outline button--compact site-header__cta" href="#contacts">
            Заказать звонок
          </a>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle__line" aria-hidden="true" />
            <span className="menu-toggle__line" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
        >
          <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-menu__link${
                  activeSection === item.id ? ' is-active' : ''
                }`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={closeMenu}
              >
                <span className="mobile-menu__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <a className="button button--accent mobile-menu__cta" href="#contacts" onClick={closeMenu}>
              Заказать звонок
            </a>
            <p className="mobile-menu__note">(добавить позже)</p>
          </div>
        </div>
      )}
    </header>
  );
}
