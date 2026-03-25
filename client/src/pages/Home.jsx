import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import StatsCounter from '../components/StatsCounter';
import SalePopup from '../components/SalePopup';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <SalePopup />
      <Hero />
      <StatsCounter />
      <section id="products" className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">// Featured</div>
            <h2 className="section-title">Featured Project Kits</h2>
            <p className="section-subtitle">
              Hand-picked hardware projects, ready to build.
            </p>
          </div>
          <FeaturedProducts />
        </div>
      </section>
      <Footer />
    </>
  );
}
