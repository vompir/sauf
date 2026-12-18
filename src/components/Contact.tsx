const contactRows = [
  { label: 'Телефон', value: '(добавить позже)' },
  { label: 'Электронная почта', value: '(добавить позже)' },
  { label: 'Адрес', value: '(добавить позже)' },
];

export function Contact() {
  return (
    <section id="contacts" className="section section--contacts" aria-labelledby="contacts-title">
      <div className="container">
        <div className="section-header">
          <h2 id="contacts-title" className="section-header__title">
            Контакты
          </h2>
          <p className="section-header__intro">(добавить позже)</p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <dl className="contact-list">
              {contactRows.map((row) => (
                <div key={row.label} className="contact-list__row">
                  <dt className="mono-label contact-list__label">{row.label}</dt>
                  <dd className="contact-list__value">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="contact-form-wrap">
            <h3 className="contact-form__title">Заказать звонок</h3>
            <p id="form-unavailable" className="form-notice">
              Отправка заявки пока недоступна.
            </p>

            <form className="contact-form" aria-describedby="form-unavailable" noValidate>
              <fieldset disabled className="contact-form__fieldset">
                <div className="field">
                  <label className="mono-label field__label" htmlFor="contact-name">
                    Имя
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Как к вам обращаться"
                  />
                </div>

                <div className="field">
                  <label className="mono-label field__label" htmlFor="contact-phone">
                    Телефон
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>

                <label className="checkbox-field" htmlFor="contact-consent">
                  <input id="contact-consent" name="consent" type="checkbox" />
                  <span className="checkbox-field__box" aria-hidden="true" />
                  <span>Согласен на обработку персональных данных</span>
                </label>

                <p className="contact-form__consent-note">(добавить позже)</p>

                <button className="button button--accent contact-form__submit" type="button" disabled>
                  Отправка пока недоступна
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
