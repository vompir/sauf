import { useEffect, useRef } from 'react';
import type { Service } from '../data/content';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      ).filter((element) => !element.hasAttribute('disabled'));

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (document.activeElement === first || !dialog.contains(document.activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="service-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        aria-describedby="service-modal-description"
        tabIndex={-1}
      >
        <div className="service-modal__header">
          <div className="service-modal__heading">
            <span className="mono-label service-modal__index">{service.number}</span>
            <h2 id="service-modal-title" className="service-modal__title">
              {service.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            className="service-modal__close"
            type="button"
            aria-label="Закрыть окно"
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="service-modal__body">
          <p id="service-modal-description" className="service-modal__description">
            {service.short}
          </p>

          {service.works.length > 0 ? (
            <div className="service-modal__works">
              <p className="mono-label service-modal__works-label">Состав работ</p>
              <ol className="work-list">
                {service.works.map((work, index) => (
                  <li key={work.title} className="work-item">
                    <span className="work-item__number mono-label">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="work-item__content">
                      <h3 className="work-item__title">{work.title}</h3>
                      {work.description && (
                        <p className="work-item__description">{work.description}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="service-modal__empty">
              <p className="mono-label service-modal__works-label">Состав работ</p>
              <p className="service-modal__empty-text">(добавить позже)</p>
            </div>
          )}

          {service.note && <p className="service-modal__note">{service.note}</p>}
        </div>
      </div>
    </div>
  );
}
