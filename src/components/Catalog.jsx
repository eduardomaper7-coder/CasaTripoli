import "./Catalog.css";

const categories = [
  {
    title: "Mujer",
    items: ["Vestidos", "Blusas", "Pantalones", "Conjuntos"],
  },
  {
    title: "Hombre",
    items: ["Camisetas", "Polos", "Pantalones", "Sudaderas"],
  },
  {
    title: "Infantil",
    items: ["Ropa niña", "Ropa niño", "Conjuntos", "Temporada"],
  },
  {
    title: "Ofertas",
    items: ["Lotes", "Liquidación", "Básicos", "Stock especial"],
  },
];

export default function Catalog() {
  return (
    <section className="catalog" id="catalogo">
      <div className="catalog__header">
        <span>Catálogo mayorista</span>
        <h2>Ropa económica organizada por categorías</h2>
        <p>
          Encuentra rápidamente las prendas que necesitas para tu tienda,
          bazar o negocio de reventa.
        </p>
      </div>

      <div className="catalog__grid">
        {categories.map((category) => (
          <article className="catalog__card" key={category.title}>
            <h3>{category.title}</h3>

            <ul>
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <button>Ver productos</button>
          </article>
        ))}
      </div>
    </section>
  );
}