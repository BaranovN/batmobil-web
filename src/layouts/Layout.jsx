import React from "react";
import { Outlet } from "react-router-dom";
import Nav from "../components/Nav";

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Nav />
        </div>
      </header>

      <Outlet />

      <footer className="site-footer">
        <div className="container footer-inner">
          <small>© {new Date().getFullYear()} ЧЕРНЫЙ БЕТМОБИЛЬ — Московские альтухи</small>
        </div>
      </footer>
    </>
  );
}