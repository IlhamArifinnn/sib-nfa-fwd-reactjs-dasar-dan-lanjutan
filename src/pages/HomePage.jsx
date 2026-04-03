import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import Teams from "../components/Teams";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductList />
      <Teams />
      <Contact />
      <Footer />
    </>
  );
};

export default HomePage;
