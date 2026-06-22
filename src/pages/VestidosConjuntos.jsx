import React, { useEffect, useState } from "react";

const products = [
  {
    name: "Vestido floral verano",
    category: "Vestidos",
    price: 8.5,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
  },
  {
    name: "Conjunto dos piezas beige",
    category: "Conjuntos",
    price: 12.9,
    size: "M-L-XL",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
  },
  {
    name: "Vestido casual negro",
    category: "Vestidos",
    price: 9.9,
    size: "S-M",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e",
  },
  {
    name: "Conjunto deportivo mujer",
    category: "Conjuntos",
    price: 14.5,
    size: "M-L",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
  },

  {
    name: "Vestido largo estampado",
    category: "Vestidos",
    price: 11.9,
    size: "S-M-L-XL",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
  },
  {
    name: "Conjunto verano colores",
    category: "Conjuntos",
    price: 13.5,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446",
  },
  {
    name: "Vestido midi elegante",
    category: "Vestidos",
    price: 10.9,
    size: "M-L",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  },
  {
    name: "Conjunto casual punto",
    category: "Conjuntos",
    price: 15.9,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
  },

  {
    name: "Vestido corto fiesta",
    category: "Vestidos",
    price: 12.5,
    size: "S-M",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  },
  {
    name: "Conjunto pantalón ancho",
    category: "Conjuntos",
    price: 16.9,
    size: "M-L-XL",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
  },
  {
    name: "Vestido básico tirantes",
    category: "Vestidos",
    price: 7.9,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  },
  {
    name: "Conjunto top y falda",
    category: "Conjuntos",
    price: 14.9,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
  },

  {
    name: "Vestido estampado playa",
    category: "Vestidos",
    price: 9.5,
    size: "S-M-L-XL",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
  },
  {
    name: "Conjunto lino verano",
    category: "Conjuntos",
    price: 17.5,
    size: "M-L",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446",
  },
  {
    name: "Vestido camisero",
    category: "Vestidos",
    price: 10.5,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
  },
  {
    name: "Conjunto básico diario",
    category: "Conjuntos",
    price: 11.5,
    size: "S-M-L",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae",
  },
];

export default function VestidosConjuntos() {
  const [category, setCategory] = useState("Todos");
  const [maxPrice, setMaxPrice] = useState("Todos");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchCategory = category === "Todos" || product.category === category;
    const matchPrice =
      maxPrice === "Todos" || product.price <= Number(maxPrice);

    return matchCategory && matchPrice;
  });

  return (
    <>
      <style>{`
        .products-page {
          padding: 130px 6% 100px;
          background: #f8fafc;
          min-height: 100vh;
        }

        .products-header {
          max-width: 900px;
          margin-bottom: 50px;
        }

        .products-header span {
          color: #991b1b;
          font-weight: 800;
          text-transform: uppercase;
        }

        .products-header h1 {
          font-size: clamp(38px, 5vw, 60px);
          color: #111827;
          margin: 15px 0;
        }

        .products-header p {
          color: #6b7280;
          font-size: 18px;
          line-height: 1.8;
        }

        .filters {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-bottom: 40px;
          background: white;
          padding: 25px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,.06);
        }

        .filters select {
          padding: 14px 18px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          font-weight: 600;
          min-width: 200px;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
        }

        .product-card {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,.08);
        }

        .product-card img {
          width: 100%;
          height: 300px;
          object-fit: cover;
        }

        .product-card__content {
          padding: 24px;
        }

        .product-card__category {
          color: #991b1b;
          font-weight: 800;
          font-size: 14px;
        }

        .product-card h3 {
          font-size: 22px;
          margin: 10px 0;
          color: #111827;
        }

        .product-card p {
          color: #6b7280;
          margin-bottom: 12px;
        }

        .product-card strong {
          display: block;
          font-size: 22px;
          color: #991b1b;
          margin-bottom: 18px;
        }

        .product-card button {
          width: 100%;
          border: none;
          background: #991b1b;
          color: white;
          padding: 14px;
          border-radius: 12px;
          font-weight: 800;
          cursor: pointer;
        }

        @media (max-width: 1100px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 650px) {
          .products-page {
            padding: 120px 20px 80px;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <main className="products-page">
        <div className="products-header">
          <span>Catálogo Casa Tripoli</span>

          <h1>Vestidos y conjuntos</h1>

          <p>
            Selección de vestidos y conjuntos al por mayor para tiendas, bazares
            y revendedores. Filtra por tipo de producto y precio.
          </p>
        </div>

        <div className="filters">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Todos</option>
            <option>Vestidos</option>
            <option>Conjuntos</option>
          </select>

          <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
            <option value="Todos">Todos los precios</option>
            <option value="10">Hasta 10€</option>
            <option value="12">Hasta 12€</option>
            <option value="15">Hasta 15€</option>
            <option value="18">Hasta 18€</option>
          </select>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.name}>
              <img src={product.image} alt={product.name} />

              <div className="product-card__content">
                <span className="product-card__category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>Tallas: {product.size}</p>

                <strong>{product.price.toFixed(2)}€</strong>

                <button>Consultar por WhatsApp</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}