import React from "react";
import batman from "../assets/batman1.svg";

export default function Home() {
  return (
    <main className="hero" role="main" aria-label="Главная">
      <div className="bat-wrap" aria-hidden="false">
        <img
          src={batman}
          alt="Логотип — летучая мышь ЧЕРНЫЙ БЕТМОБИЛЬ"
          className="bat-logo"
        />
      </div>

      <div className="site-title">
        <h1>ЧЕРНЫЙ БЕТМОБИЛЬ</h1>
        <p className="tagline">Московские альтухи мы ждем вас</p>
      </div>
    </main>
  );
}