import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import Reveal from '../components/Reveal';

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!WEB3FORMS_ACCESS_KEY) {
      console.error(
        'Missing VITE_WEB3FORMS_ACCESS_KEY. Get a free key at https://web3forms.com and set it in your .env file.'
      );
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `[${form.subject || 'General Inquiry'}] New message from ${form.name}`,
          from_name: 'FAMZ Games Website',
          name: form.name,
          email: form.email,
          topic: form.subject,
          message: form.message,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="page">
      <section className="page-hero">
        <div className="container page-hero__inner">
          <Reveal>
            <span className="section__eyebrow">Contact</span>
            <h1 className="page-hero__title">
              Get in <span className="text-accent">Touch</span>
            </h1>
            <p className="page-hero__desc">
              Have a question or want to work with us? We would love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <Reveal direction="left">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership</option>
                    <option value="press">Press & Media</option>
                    <option value="support">Game Support</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what's on your mind..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn--glow interactive"
                  disabled={status === 'loading' || status === 'sent'}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={16} className="spin" /> Sending...
                    </>
                  ) : status === 'sent' ? (
                    <>
                      <CheckCircle size={16} /> Sent
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>

                {status === 'error' && (
                  <p className="form-error" role="alert">
                    <AlertCircle size={15} />
                    Something went wrong. Please try again or email us directly at{' '}
                    <a href="mailto:info@famzgames.com">info@famzgames.com</a>.
                  </p>
                )}
              </form>
            </Reveal>

            <Reveal direction="right" delay={0.15}>
              <div className="contact-info">
                <h3>Contact Information</h3>
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:info@famzgames.com" className="interactive">
                      info@famzgames.com
                    </a>
                  </div>
                </div>
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:+923324486732" className="interactive">
                      +92 332 4486732
                    </a>
                  </div>
                </div>
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong>Studio</strong>
                    <span>Lahore, Pakistan</span>
                  </div>
                </div>
                <div className="contact-info__card">
                  <strong>Join our community</strong>
                  <p>Reach out any time — we read every message and reply within a few business days.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {status === 'sent' && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
          >
            <CheckCircle size={20} />
            Message sent successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
