import React from "react";
import { NavLink } from "react-router-dom";

export default function Nav() {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " nav-link--active" : "");
  return (
    <nav className="nav" aria-label="Главная навигация">
      <NavLink to="/" className={linkClass} end>
        Главная
      </NavLink>
      <NavLink to="/performances" className={linkClass}>
        Выступления
      </NavLink>
      <NavLink to="/afisha" className={linkClass}>
        Афиша
      </NavLink>
      <NavLink to="/residents" className={linkClass}>
        Резиденты
      </NavLink>
      <NavLink to="/contact" className={linkClass}>
        Контакты
      </NavLink>
    </nav>
  );
}