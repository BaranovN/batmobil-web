import React from "react";
import ContactForm from "../components/ContactForm";

const TG_LINK = "https://t.me/TemaLarionoff";

export default function Contact() {
  return (
    <section className="contact container" aria-label="Контакт">
      <h2 className="section-title">Контакты</h2>

      <p>Пишите нам в Telegram:</p>

      <div className="tg-row" aria-hidden={false}>
        <a
          className="tg-link"
          href={TG_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Открыть Telegram профиль @TemaLarionoff"
        >
          @TemaLarionoff
        </a>

        <a
          className="tg-btn"
          href={TG_LINK}
          target="_blank"
          rel="noopener noreferrer"
          role="button"
          aria-pressed="false"
        >
          Открыть в Telegram
        </a>
      </div>

      {/* Используем реальный компонент формы, который делает POST к бэку */}
      <ContactForm />
    </section>
  );
}