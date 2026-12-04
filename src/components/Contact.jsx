import {
  ArrowRight,
  Mail,
  Briefcase,
  Code2,
  MapPin,
} from 'lucide-react';

import '../styles/Contact.css';

export default function Contact() {
    return (
        <section
            className="contact-section"
            id="contact"
            style={{
                backgroundImage: "url('/images/contact-background.png')",
            }}
        >
      <div className="contact-inner">

        {/* Editorial introduction */}

        <div className="contact-content">
          <div className="contact-heading">
            <h2>Let's Connect</h2>

            <span
              className="contact-heading-line"
              aria-hidden="true"
            >
              ✦
            </span>
          </div>

          <h3>
            Let's create
            <br />
            something <em>meaningful.</em>
          </h3>

          <p>
            I'm always interested in connecting with people
            who share a passion for technology, thoughtful
            design and meaningful innovation.
          </p>
        </div>

        {/* Contact information */}

        <div className="contact-details">

          <a href="mailto:malaikan72@gmail.com">
            <Mail size={18} strokeWidth={1.4} />
            <span>malaikan72@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/malaika-noor-xx/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Briefcase size={18} strokeWidth={1.4} />
            <span>linkedin.com/in/malaika-noor-xx</span>
          </a>

          <a
            href="https://github.com/MalaikaNoor"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={18} strokeWidth={1.4} />
            <span>github.com/MalaikaNoor</span>
          </a>

          <div className="contact-location">
            <MapPin size={18} strokeWidth={1.4} />
            <span>Perth, Western Australia</span>
          </div>

        </div>

        {/* Contact action */}

        <div className="contact-action">
          <a
            className="contact-button"
            href="mailto:malaikan72@gmail.com"
          >
            Get in Touch
            <ArrowRight size={17} strokeWidth={1.5} />
          </a>
        </div>

      </div>
    </section>
  );
}