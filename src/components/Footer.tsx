import { navItems } from '../data/content';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="brand brand--footer" href="#top" aria-label="САУФ-Групп — наверх">
              <span className="brand__strong">САУФ</span>
              <span className="brand__light">-Групп</span>
            </a>
            <p className="site-footer__description">
              Профессиональные решения в области благоустройства городов.
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Навигация в подвале">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="site-footer__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-footer__contacts">
            <p className="site-footer__label">Контакты</p>
            <p className="site-footer__contact-text">(добавить позже)</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 САУФ-Групп</span>
          <span>Политика конфиденциальности (добавить позже)</span>
        </div>
      </div>
    </footer>
  );
}
