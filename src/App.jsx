
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';
import About from './components/About';
import Highlights from './components/Highlights';
import SelectedWork from './components/SelectedWork';
import Skills from './components/Skills';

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

      </main>

    </div>
  );
}

export default App;
