import Hero from '../components/Hero';
import About from '../components/About';
import Highlights from '../components/Highlights';
import SelectedWork from '../components/SelectedWork';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import QuoteBanner from '../components/QuoteBanner';
import NoorlineFeature from '../components/NoorlineFeature';
import Contact from '../components/Contact';

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Highlights />
      <SelectedWork />
      <Skills />
      <Experience />
      <QuoteBanner />
      <NoorlineFeature />
      <Contact />
    </>
  );
}

export default Home;