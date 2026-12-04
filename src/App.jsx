import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';
import About from './components/About';
import Highlights from './components/Highlights';
import SelectedWork from './components/SelectedWork';
import Skills from './components/Skills';
import Experience from './components/Experience';
import QuoteBanner from './components/QuoteBanner';
import NoorlineFeature from './components/NoorlineFeature';

function App() {
  return (
    <div className="portfolio">

      <Navbar />

      <main>
        <Hero />

        <About />

        <Highlights />

        <SelectedWork />

        <Skills />

        <Experience />

        <QuoteBanner />

        <NoorlineFeature />

      </main>

    </div>
  );
}

export default App;
