import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import Performances from "./pages/Performances";
import Afisha from "./pages/Afisha";
import Residents from "./pages/Residents";
import Resident from "./pages/Resident"; // подключили страницу резидента
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="performances" element={<Performances />} />
          <Route path="afisha" element={<Afisha />} />
          <Route path="residents" element={<Residents />} />
          <Route path="residents/:id" element={<Resident />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}