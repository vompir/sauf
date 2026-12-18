export function About() {
  return (
    <section id="about" className="section section--about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-header">
          <h2 id="about-title" className="section-header__title">
            О компании
          </h2>
          <p className="section-header__intro">
            Профессиональные решения в области благоустройства городов.
          </p>
        </div>

        <div className="about-grid">
          <p className="about-grid__statement">
            Дизайн-код и комплексные стратегии развития городской среды.
          </p>

          <div className="about-grid__body">
            <p>
              САУФ-Групп — профессиональные решения в области благоустройства
              городов: дизайн-код и комплексные стратегии развития городской
              среды, градостроительное проектирование, инженерные изыскания,
              кадастровые работы, строительно-монтажные работы, промышленное и
              гражданское проектирование.
            </p>
            <div className="about-note">
              <p className="mono-label about-note__label">История компании</p>
              <p className="about-note__text">(добавить позже)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
