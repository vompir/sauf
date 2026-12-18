import type { Service } from '../data/content';
import { services } from '../data/content';

interface ServicesProps {
  onOpenService: (service: Service, trigger: HTMLElement) => void;
}

export function Services({ onOpenService }: ServicesProps) {
  return (
    <section id="services" className="section section--services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header">
          <h2 id="services-title" className="section-header__title">
            Услуги
          </h2>
          <p className="section-header__intro">
            Шесть направлений работ: от дизайн-кода и градостроительного
            проектирования до изысканий, кадастровых и строительно-монтажных
            работ.
          </p>
        </div>

        <div className="service-list">
          {services.map((service) => (
            <article key={service.id} className="service-row">
              <span className="service-row__number mono-label">{service.number}</span>
              <h3 className="service-row__title">{service.title}</h3>
              <p className="service-row__short">{service.short}</p>
              <button
                className="service-row__trigger"
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => onOpenService(service, event.currentTarget)}
              >
                <span>Состав работ</span>
                <span className="service-row__plus" aria-hidden="true">
                  +
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
