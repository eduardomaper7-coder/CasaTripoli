import React from "react";

const products = [
  {
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    title: "Moda Mujer",
    text: "Vestidos, blusas, conjuntos y novedades de temporada."
  },
  {
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    title: "Moda Hombre",
    text: "Camisetas, polos, pantalones y básicos para cualquier negocio."
  },
  {
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",
    title: "Moda Infantil",
    text: "Gran variedad de prendas para niño y niña."
  }
];

export default function FeaturedProducts() {
  return (
    <>
      <style>
        {`
          .featured {
            padding: 120px 6%;
            background: #f8fafc;
          }

          .featured__header {
            text-align: center;
            max-width: 800px;
            margin: 0 auto 70px;
          }

          .featured__subtitle {
            color: #991b1b;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          .featured__title {
            font-size: clamp(38px, 5vw, 60px);
            margin: 15px 0;
            color: #111827;
          }

          .featured__description {
            color: #6b7280;
            font-size: 18px;
            line-height: 1.8;
          }

          .featured__grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
          }

          .featured__card {
            background: white;
            border-radius: 25px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0,0,0,.08);
            transition: .3s;
          }

          .featured__card:hover {
            transform: translateY(-8px);
          }

          .featured__image {
            height: 380px;
            overflow: hidden;
          }

          .featured__image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .featured__content {
            padding: 30px;
          }

          .featured__content h3 {
            font-size: 28px;
            margin-bottom: 10px;
            color: #111827;
          }

          .featured__content p {
            color: #6b7280;
            line-height: 1.7;
            margin-bottom: 25px;
          }

          .featured__button {
            background: #991b1b;
            color: white;
            border: none;
            padding: 14px 22px;
            border-radius: 12px;
            font-weight: 700;
            cursor: pointer;
          }

          @media (max-width: 1000px) {
            .featured__grid {
              grid-template-columns: 1fr;
            }

            .featured__image {
              height: 300px;
            }
          }
        `}
      </style>

      <section className="featured">
        <div className="featured__header">
          <span className="featured__subtitle">
            Nuestro catálogo
          </span>

          <h2 className="featured__title">
            Miles de productos para tu negocio
          </h2>

          <p className="featured__description">
            Descubre nuestras principales categorías de ropa al por mayor.
            Stock constante, precios competitivos y novedades durante todo el año.
          </p>
        </div>

        <div className="featured__grid">
          {products.map((product) => (
            <div className="featured__card" key={product.title}>
              <div className="featured__image">
                <img src={product.image} alt={product.title} />
              </div>

              <div className="featured__content">
                <h3>{product.title}</h3>
                <p>{product.text}</p>

                <button className="featured__button">
                  Ver categoría
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}