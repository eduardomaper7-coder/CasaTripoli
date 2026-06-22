
import heroImage from "../assets/hero-model.png";

export default function Hero() {
  return (
    <>
      <style>
        {`
          .hero {
            position: relative;
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              #0f172a 0%,
              #7f1d1d 50%,
              #dc2626 100%
            );
            overflow: hidden;
            display: flex;
            align-items: center;
            padding-top: 85px;
          }

          .hero__overlay {
            position: absolute;
            width: 500px;
            height: 500px;
            background: rgba(255,255,255,0.08);
            border-radius: 50%;
            top: -150px;
            right: -100px;
            filter: blur(50px);
          }

          .hero__container {
            width: 90%;
            max-width: 1400px;
            margin: auto;
            display: grid;
            grid-template-columns: 1.1fr 0.9fr;
            gap: 60px;
            align-items: center;
            position: relative;
            z-index: 2;
          }

          .hero__badge {
            background: rgba(255,255,255,0.15);
            color: white;
            padding: 10px 18px;
            border-radius: 999px;
            display: inline-block;
            margin-bottom: 25px;
            font-weight: 600;
          }

          .hero__content h1 {
            color: white;
            font-size: clamp(3rem, 7vw, 5.5rem);
            line-height: 1;
            margin-bottom: 20px;
          }

          .hero__content h1 span {
            display: block;
            font-size: 1.5rem;
            margin-top: 20px;
            color: #f8fafc;
            font-weight: 400;
            line-height: 1.4;
          }

          .hero__content p {
            color: #e5e7eb;
            font-size: 1.15rem;
            line-height: 1.8;
            max-width: 650px;
          }

          .hero__buttons {
            display: flex;
            gap: 20px;
            margin-top: 35px;
          }

          .btn {
            border: none;
            padding: 15px 30px;
            border-radius: 12px;
            cursor: pointer;
            font-size: 1rem;
            font-weight: 700;
            transition: .3s;
          }

          .btn-primary {
            background: white;
            color: #7f1d1d;
          }

          .btn-primary:hover {
            transform: translateY(-3px);
          }

          .btn-secondary {
            background: transparent;
            border: 2px solid white;
            color: white;
          }

          .hero__stats {
            display: flex;
            gap: 50px;
            margin-top: 50px;
          }

          .hero__stats h3 {
            color: white;
            font-size: 2rem;
            margin-bottom: 5px;
          }

          .hero__stats span {
            color: #d1d5db;
          }

          .hero__image {
            display: flex;
            justify-content: center;
          }

          .hero__image img {
            width: 100%;
            max-width: 550px;
            height: 650px;
            object-fit: cover;
            border-radius: 30px;
            box-shadow: 0 25px 60px rgba(0,0,0,.35);
          }

          @media (max-width: 1000px) {
            .hero__container {
              grid-template-columns: 1fr;
              text-align: center;
            }

            .hero__buttons {
              justify-content: center;
            }

            .hero__stats {
              justify-content: center;
              flex-wrap: wrap;
            }

            .hero__image img {
              height: 450px;
            }
          }

          @media (max-width: 600px) {
            .hero__buttons {
              flex-direction: column;
            }

            .btn {
              width: 100%;
            }
          }
        `}
      </style>

      <section className="hero">
        <div className="hero__overlay"></div>

        <div className="hero__container">
          <div className="hero__content">
            <span className="hero__badge">
              Mayorista de ropa económica en Tenerife
            </span>

            <h1>
              Casa Tripoli
              <span>
                Moda al por mayor con precios competitivos para tu negocio
              </span>
            </h1>

            <p>
              Más variedad, más stock y mejores oportunidades para tiendas,
              bazares y revendedores. Encuentra ropa económica con la mejor
              relación calidad-precio.
            </p>

            <div className="hero__buttons">
              <button className="btn btn-primary">
                Ver Catálogo
              </button>

              <button className="btn btn-secondary">
                Contactar
              </button>
            </div>

            <div className="hero__stats">
              <div>
                <h3>+500</h3>
                <span>Referencias</span>
              </div>

              <div>
                <h3>Mayorista</h3>
                <span>Precios bajos</span>
              </div>

              <div>
                <h3>Tenerife</h3>
                <span>Distribución local</span>
              </div>
            </div>
          </div>

          <div className="hero__image">
            <img
              src={heroImage}
              alt="Moda al por mayor Casa Tripoli"
            />
          </div>
        </div>
      </section>
    </>
  );
}
