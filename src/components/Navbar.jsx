import React from "react";

export default function Navbar() {
  return (
    <>
      <style>
        {`
          .navbar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 85px;
            background: #ffffff;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 6%;
            z-index: 9999;
            box-shadow: 0 4px 20px rgba(0,0,0,0.06);
            border-bottom: 1px solid #f1f5f9;
          }

          .navbar__logo {
            display: flex;
            align-items: center;
            width: 220px;
            height: 60px;
          }

          .navbar__logo img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }

          .navbar__logo-placeholder {
            font-size: 28px;
            font-weight: 800;
            color: #991b1b;
            letter-spacing: -1px;
          }

          .navbar__menu {
            display: flex;
            align-items: center;
            gap: 38px;
          }

          .navbar__menu a {
            text-decoration: none;
            color: #111827;
            font-weight: 600;
            font-size: 15px;
            transition: .25s;
          }

          .navbar__menu a:hover {
            color: #991b1b;
          }

          .navbar__actions {
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .navbar__catalog {
            text-decoration: none;
            color: #111827;
            font-weight: 600;
          }

          .navbar__button {
            background: #991b1b;
            color: white;
            text-decoration: none;
            padding: 14px 24px;
            border-radius: 12px;
            font-weight: 700;
            transition: .25s;
          }

          .navbar__button:hover {
            background: #7f1d1d;
            transform: translateY(-2px);
          }

          .navbar__mobile {
            display: none;
          }

          @media (max-width: 992px) {

            .navbar {
              padding: 0 20px;
            }

            .navbar__menu {
              display: none;
            }

            .navbar__catalog {
              display: none;
            }

            .navbar__button {
              padding: 12px 18px;
              font-size: 14px;
            }

            .navbar__logo {
              width: 180px;
            }
          }
        `}
      </style>

      <header className="navbar">
        <div className="navbar__logo">
          {/* CAMBIA POR TU LOGO */}
          {/* <img src="/logo.png" alt="Casa Tripoli" /> */}

          <div className="navbar__logo-placeholder">
            Casa Tripoli
          </div>
        </div>

        <nav className="navbar__menu">
          <a href="/">Inicio</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#mujer">Mujer</a>
          <a href="#hombre">Hombre</a>
          <a href="#infantil">Infantil</a>
          <a href="#ofertas">Ofertas</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <div className="navbar__actions">
          <a href="#catalogo" className="navbar__catalog">
            Ver catálogo
          </a>

          <a
            href="https://wa.me/34600000000"
            className="navbar__button"
          >
            WhatsApp
          </a>
        </div>
      </header>
    </>
  );
}