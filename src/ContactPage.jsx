'use client';

import { useState } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

const initialMessage = '';

export default function ContactPage() {
  const [formMessage, setFormMessage] = useState(initialMessage);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    };

    const response = await fetch('https://formspree.io/f/xrbkkzqn', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      setFormMessage('Message sent. I will get back to you soon.');
      form.reset();
      return;
    }

    setFormMessage('Message could not be sent. Please try email instead.');
  }

  return (
    <div className="page page-contact">
      <section className="page-panel page-header-panel">
        <span className="section-label">Contact</span>
        <h1>Let&apos;s build a mobile product that is ready for the real world.</h1>
      </section>

      <section className="contact-grid">
        <article className="contact-copy page-panel">
          <p>
            I am available for full stack web development, mobile app builds, product redesigns,
            and focused consulting on architecture, release strategy, or App Store and Play Store
            readiness.
          </p>
          <p>
            If you already have a product in motion, I can help tighten the web or mobile
            experience, improve system reliability, and reduce friction between development and
            shipping for teams in Murrieta, Temecula, the Inland Empire, Los Angeles, San Diego,
            and across Southern California.
          </p>

          <div className="contact-methods">
            <a className="contact-method-card contact-method-card--email" href="mailto:jonasweeks.dev@gmail.com">
              <FaEnvelope />
              <div>
                <strong>Email</strong>
                <span className="contact-method-value contact-method-value--email">jonasweeks.dev@gmail.com</span>
              </div>
            </a>
            <a className="contact-method-card" href="https://github.com/JWeeks90038" target="_blank" rel="noreferrer">
              <FaGithub />
              <div>
                <strong>GitHub</strong>
                <span>Code and experiments</span>
              </div>
            </a>
            <a className="contact-method-card" href="https://www.linkedin.com/in/jonas-weeks-447136a4" target="_blank" rel="noreferrer">
              <FaLinkedin />
              <div>
                <strong>LinkedIn</strong>
                <span>Professional contact</span>
              </div>
            </a>
            <a className="contact-method-card" href="https://www.instagram.com/treecastle82/" target="_blank" rel="noreferrer">
              <FaInstagram />
              <div>
                <strong>Instagram</strong>
                <span>Creative process and updates</span>
              </div>
            </a>
          </div>
        </article>

        <article className="contact-form-panel page-panel">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-grid">
              <label className="form-field">
                <span className="field-label">Name</span>
                <input type="text" name="name" required />
              </label>
              <label className="form-field">
                <span className="field-label">Email</span>
                <input type="email" name="email" required />
              </label>
              <label className="form-field full-width">
                <span className="field-label">Project brief</span>
                <textarea
                  name="message"
                  rows="7"
                  required
                  placeholder="What are you building, what stage are you in, and where do you need help?"
                />
              </label>
            </div>
            <div className="contact-actions">
              <button className="submit-button" type="submit">
                Send Inquiry
              </button>
              <span className="field-note">Reply window is usually within 1-2 business days.</span>
            </div>
            {formMessage ? <p className="form-response">{formMessage}</p> : null}
          </form>
        </article>
      </section>
    </div>
  );
}