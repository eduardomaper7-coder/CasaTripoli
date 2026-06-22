import React from "react";

export default function Footer() {
  return (
    <>
      <style>
        {`
          .footer {
            background: #111827;
            color: white;
            padding: 80px 6% 30px;
          }

          .footer__container {
            max-width: 1400px;
            margin: 0 auto;
          }

          .footer__top {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 50px;
            padding-bottom: 50px;
            border-bottom: 1px solid rgba(255,255,255,.1);
          }

          .footer__brand h2 {
            font-size: 2rem;
            margin-bottom: 15px;
          }

          .footer__brand p {
            color: #9ca3af;
            line-height: 1.8;
            max-width: 400px;
          }

          .footer__column h3 {
            margin-bottom: 20px;
            font-size: 1.1rem;
          }

          .footer__column ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          .footer__column li {
            margin-bottom: 12px;
          }

          .footer__column a {
            color: #9ca3af;
            text-decoration: none;
            transition: .3s;
          }

          .footer__column a:hover {
            color: white;
          }

          .footer__contact {
            color: #9ca3af;
            line-height: 2;
          }

          .footer__bottom {
            margin-top: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 15px;
          }

          .footer__bottom p {
            color: #9ca3af;
            margin: 0;
          }

          .footer__socials {
            display: flex;
            gap: 15px;
          }

          .footer__socials a {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background: rgba(255,255,255,.08);
            display: flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            color: white;
            transition: .3s;
          }

          .footer__socials a:hover {
            background: #991b1b;
          }

          @media (max-width: 900px) {
            .footer__top {
              grid-template-columns: 1fr;
            }

            .footer__bottom {
              flex-direction: column;
              text-align: center;
            }
          }
        `}
      </style>

      <footer className="footer">
        <div className="footer__container">

          <div className="footer__top">

            <div className="footer__brand">
              <h2>Casa Tripoli</h2>

              <p>
                Mayorista de ropa económica en Tenerife. Amplio catálogo de
                moda para mujer, hombre e infantil con precios competitivos
                para tiendas, bazares y profesionales del sector.
              </p>
            </div>

            <div className="footer__column">
              <h3>Catálogo</h3>

              <ul>
                <li><a href="#mujer">Mujer</a></li>
                <li><a href="#hombre">Hombre</a></li>
                <li><a href="#infantil">Infantil</a></li>
                <li><a href="#ofertas">Ofertas</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h3>Empresa</h3>

              <ul>
                <li><a href="/">Inicio</a></li>
                <li><a href="#catalogo">Catálogo</a></li>
                <li><a href="#contacto">Contacto</a></li>
                <li><a href="/legal">Aviso Legal</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h3>Contacto</h3>

              <div className="footer__contact">
                📍 Tenerife, España
                <br />
                📞 +34 600 000 000
                <br />
                ✉️ info@casatripoli.com
              </div>
            </div>

          </div>

          <div className="footer__bottom">
            <p>
              © {new Date().getFullYear()} Casa Tripoli. Todos los derechos reservados.
            </p>

            <div className="footer__socials">
              <a href="#">f</a>
              <a href="#">ig</a>
              <a href="#">wa</a>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}