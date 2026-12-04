import { ArrowUp } from 'lucide-react';
import '../styles/Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">

        {/* Personal branding */}

        <a href="#home" className="footer-brand">
          Malaika Noor
        </a>

        {/* Copyright */}

        <p className="footer-copyright">
          © {currentYear} Malaika Noor. All rights reserved.
        </p>

        {/* Social links */}

        <div className="footer-links">

          <a
            href="https://www.linkedin.com/in/malaika-noor-xx/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/MalaikaNoor"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:malaikan72@gmail.com">
            Email
          </a>

          <button
            type="button"
            className="footer-scroll-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} strokeWidth={1.5} />
          </button>

        </div>

      </div>
    </footer>
  );
}