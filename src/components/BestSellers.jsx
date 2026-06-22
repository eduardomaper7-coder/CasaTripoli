import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    title: "Vestidos y conjuntos",
    sales: "Más vendidos en moda mujer",
    link: "/catalogo/vestidos-conjuntos",
  },
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
    title: "Camisetas y polos",
    sales: "Top ventas en moda hombre",
    link: "#",
  },
  {
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea",
    title: "Ropa infantil",
    sales: "Alta rotación todo el año",
    link: "#",
  },
  {
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
    title: "Ofertas y liquidaciones",
    sales: "Los mejores precios del almacén",
    link: "#",
  },
];

export default function BestSellers() {
  return (
    <>
      <style>{`
        .bestsellers {
          padding: 0 6% 120px;
          background: white;
        }

        .bestsellers__header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 60px;
        }

        .bestsellers__badge {
          display: inline-block;
          color: #991b1b;
          background: rgba(153, 27, 27, 0.08);
          padding: 10px 18px;
          border-radius: 999px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 18px;
        }

        .bestsellers__title {
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.1;
          margin: 0 0 18px;
          color: #111827;
        }

        .bestsellers__description {
          color: #6b7280;
          font-size: 18px;
          line-height: 1.8;
          margin: 0;
        }

        .bestsellers__grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .bestseller-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,.08);
          transition: .3s;
          text-decoration: none;
          color: inherit;
          display: block;
        }

        .bestseller-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 45px rgba(0,0,0,.12);
        }

        .bestseller-card img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          display: block;
        }

        .bestseller-card__content {
          padding: 25px;
        }

        .bestseller-card__tag {
          display: inline-block;
          background: #dc2626;
          color: white;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 15px;
        }

        .bestseller-card h3 {
          font-size: 24px;
          color: #111827;
          margin: 0 0 10px;
        }

        .bestseller-card p {
          color: #6b7280;
          margin: 0 0 20px;
          line-height: 1.6;
        }

        .bestseller-card button {
          width: 100%;
          border: none;
          background: #991b1b;
          color: white;
          padding: 14px;
          border-radius: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        .bestseller-card button:hover {
          background: #7f1d1d;
        }

        @media (max-width: 1100px) {
          .bestsellers__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .bestsellers {
            padding: 0 20px 80px;
          }

          .bestsellers__grid {
            grid-template-columns: 1fr;
          }

          .bestseller-card img {
            height: 280px;
          }
        }
      `}</style>

      <section className="bestsellers">
        <div className="bestsellers__header">
          <span className="bestsellers__badge">Lo más vendido</span>

          <h2 className="bestsellers__title">
            Los productos favoritos de nuestros clientes
          </h2>

          <p className="bestsellers__description">
            Descubre las categorías con mayor demanda entre tiendas, bazares y
            comercios que compran en Casa Tripoli.
          </p>
        </div>

        <div className="bestsellers__grid">
          {products.map((product) => (
            <Link
              to={product.link}
              className="bestseller-card"
              key={product.title}
            >
              <img src={product.image} alt={product.title} />

              <div className="bestseller-card__content">
                <span className="bestseller-card__tag">Bestseller</span>
                <h3>{product.title}</h3>
                <p>{product.sales}</p>
                <button>Ver productos</button>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}