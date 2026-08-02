import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Companies from "../components/Companies";
import LatestJobs from "../components/LatestJobs";
import Features from "../components/Features";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import "../components/Home.css";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Companies />
      <LatestJobs />
      <Features />
      <Stats />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;