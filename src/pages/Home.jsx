import { NavBar } from "../components/NavBar";
import { Banner } from "../components/Banner";
import About from "../components/About";
import { Skills } from "../components/Skills";
import CaseStudies from "./CaseStudies";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

const Home = () => {
  return (
    <>
      <NavBar />
      <Banner />
      <About />
      <Skills />
      <CaseStudies />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;