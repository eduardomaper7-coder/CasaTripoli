import React from "react";

export default function AboutUs() {
  return (
    <>
      <style>
        {`
          .about {
            padding: 120px 6%;
            background: #ffffff;
          }

          .about__container {
            max-width: 1400px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 80px;
            align-items: center;
          }

          .about__image {
            position: relative;
          }

          .about__image-box {
            height: 550px;
            border-radius: 30px;
            background: linear-gradient(
              135deg,
              #991b1b,
              #7f1d1d
            );
            overflow: hidden;
          }

          .about__image-box img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .about__badge {
            display: inline-block;
            padding: 10px 18px;
            border-radius: 999px;
            background: rgba(153, 27, 27, .08);
            color: #991b1b;
            font-weight: 700;
            margin-bottom: 20px;
          }

          .about__content h2 {
            font-size: clamp(38px, 5vw, 60px);
            line-height: 1.1;
            color: #111827;
            margin-bottom: 25px;
          }

          .about__content p {
            font-size: 18px;
            line-height: 1.9;
            color: #4b5563;
            margin-bottom: 20px;
          }

          .about__features {
            margin-top: 40px;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }

          .about__feature {
            padding: 25px;
            background: #f8fafc;
            border-radius: 18px;
          }

          .about__feature h3 {
            color: #991b1b;
            margin-bottom: 10px;
            font-size: 1.2rem;
          }

          .about__feature p {
            margin: 0;
            font-size: 15px;
            line-height: 1.6;
          }

          @media (max-width: 1000px) {
            .about__container {
              grid-template-columns: 1fr;
            }

            .about__image-box {
              height: 400px;
            }

            .about__features {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>

      <section className="about" id="nosotros">
        <div className="about__container">

          <div className="about__image">
            <div className="about__image-box">
              {/* Sustituye por una foto de la tienda o almacén */}
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
                alt="Casa Tripoli"
              />
            </div>
          </div>

          <div className="about__content">
            <span className="about__badge">
              Sobre Casa Tripoli
            </span>

            <h2>
              Más que un proveedor,
              <br />
              un socio para tu negocio
            </h2>

            <p>
              En Casa Tripoli llevamos años ofreciendo ropa económica al por
              mayor en Tenerife, ayudando a tiendas, bazares y profesionales
              del sector a encontrar productos con una excelente relación
              calidad-precio.
            </p>

            <p>
              Nuestro objetivo es facilitar a nuestros clientes un catálogo
              amplio, stock constante y precios competitivos para que puedan
              maximizar la rentabilidad de sus negocios.
            </p>

            <div className="about__features">

              <div className="about__feature">
                <h3>Amplio catálogo</h3>
                <p>
                  Moda para mujer, hombre e infantil con novedades constantes.
                </p>
              </div>

              <div className="about__feature">
                <h3>Precios competitivos</h3>
                <p>
                  Pensados para tiendas y profesionales que buscan margen.
                </p>
              </div>

              <div className="about__feature">
                <h3>Stock disponible</h3>
                <p>
                  Gran variedad de referencias listas para servir.
                </p>
              </div>

              <div className="about__feature">
                <h3>Atención cercana</h3>
                <p>
                  Asesoramiento personalizado para cada cliente.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}