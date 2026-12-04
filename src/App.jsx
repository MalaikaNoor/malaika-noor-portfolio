
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './App.css';

function App() {
  return (
    <div className="portfolio">

      <Navbar />

      <main>
        <Hero />

        <section id="about" className="section section-light">
          <div className="container">
            <p className="eyebrow">About Me</p>

            <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
              I like figuring out what we're
              <em> actually </em>
              trying to solve.
            </h2>
          </div>
        </section>
      </main>

    </div>
  );
}

export default App;
