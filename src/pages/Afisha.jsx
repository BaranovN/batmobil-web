import React from "react";
import joker from "../assets/joker-hat-svgrepo-com.svg";

export default function Afisha() {
  return (
    <section className="about container afisha" aria-label="Афиша">
      {/* Скрытый заголовок для доступности — визуально не показан */}
      <h2 className="hidden-visually">Афиша</h2>

      <div className="afisha-centered" role="img" aria-label="Афиша — символ джокера">
        <img src={joker} alt="" className="afisha-sole" />
      </div>
    </section>
  );
}