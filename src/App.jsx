import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import BestSellers from "./components/BestSellers";
import Catalog from "./components/Catalog";
import Footer from "./components/Footer";

import VestidosConjuntos from "./pages/VestidosConjuntos";

const Home = () => (
  <>
    <Hero />
    <AboutUs />
    <BestSellers />
    <Catalog />
  </>
);

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo/vestidos-conjuntos" element={<VestidosConjuntos />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;