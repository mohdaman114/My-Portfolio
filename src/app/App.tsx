import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { LoadingScreen } from "./components/LoadingScreen";
import { BackToTop } from "./components/BackToTop";

export default function App() {
  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Highlights />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
        <BackToTop />
      </div>
    </>
  );
}