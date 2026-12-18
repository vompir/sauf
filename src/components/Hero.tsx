export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="mono-label hero__kicker">
            САУФ-Групп / дизайн-код и развитие городской среды
          </p>
          <h1 id="hero-title" className="hero__title">
            Профессиональные решения в области благоустройства городов
          </h1>
          <p className="hero__lead">
            Дизайн-код и комплексные стратегии развития городской среды.
            Надежность. Опыт. Ответственность.
          </p>
          <div className="hero__actions">
            <a className="button button--accent" href="#contacts">
              Заказать звонок
            </a>
            <a className="button button--outline" href="#services">
              Услуги
            </a>
          </div>
        </div>

        <aside className="hero__field" aria-label="Поле для материалов проекта">
          <div className="hero__field-top mono-label">
            <span>Поле проекта</span>
            <span>01</span>
          </div>
          <div className="hero__field-center">
            <p className="hero__field-title">Материал проекта</p>
            <p className="hero__field-text">(добавить позже)</p>
          </div>
          <div className="hero__field-bottom mono-label">
            <span>САУФ-Групп</span>
            <span>2026</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
