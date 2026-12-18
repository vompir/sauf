import { licenses } from '../data/content';

export function Licenses() {
  return (
    <section id="licenses" className="section section--licenses" aria-labelledby="licenses-title">
      <div className="container">
        <div className="licenses-layout">
          <div className="licenses-intro">
            <h2 id="licenses-title" className="licenses-intro__title">
              Лицензии
            </h2>
            <p className="licenses-intro__text">(добавить позже)</p>
          </div>

          <div className="licenses-grid">
            {licenses.map((license) => (
              <article key={license.id} className="license-card">
                <div className="license-frame" aria-hidden="true">
                  <span className="mono-label license-frame__number">
                    {license.number}
                  </span>
                  <span className="license-frame__status">{license.status}</span>
                </div>
                <div className="license-card__meta">
                  <span className="mono-label license-card__number">
                    {license.number}
                  </span>
                  <h3 className="license-card__title">{license.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
