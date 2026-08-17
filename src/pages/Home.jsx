import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import CoursesPreview from "../components/CoursesPreview";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Contact from "./Contact";

function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Stats />
      <Features />
      <CoursesPreview />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Contact />
    </main>
  );
}

export default Home;