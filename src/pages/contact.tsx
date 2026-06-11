// src/pages/contact.js
// Contact page — route: /contact
// File-based routing: creating this file registers /contact automatically.

import Head from 'next/head';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import styles from '../styles/Contact.module.css';

type FormData = {
  name: string;
  email: string;
  message: string;
};

const Contact = () => {

  // Local state for the contact form fields
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  // Controlled input handler
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((currentFormData) => ({ ...currentFormData, [name]: value }));
  };

  // Form submission — in production this would POST to an API route
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <>
      <Head>
        <title>Contact — hemjaygfx</title>
        <meta name="description" content="Get in touch with Suleiman Abdulmajeed" />
      </Head>

      <div className={styles.page}>

        {/* ── Page Header ── */}
        <div className={styles.pageHeader}>
          <p className={styles.eyebrow}>Let's work together</p>
          <h1 className={styles.pageTitle}>Contact</h1>
          <p className={styles.pageSub}>Have a project in mind? Let's talk.</p>
        </div>

        <div className={styles.layout}>

          {/* ── Contact Info ── */}
          <div className={styles.infoCol}>
            <h2 className={styles.infoTitle}>Get In Touch</h2>
            <p className={styles.infoText}>
              I'm currently open to new opportunities, freelance projects,
              and collaborations. Drop a message and I'll get back to you.
            </p>

            <div className={styles.contactItems}>
              {[
                { label: 'Email',    value: 'hemjaygfx@gmail.com'       },
                { label: 'GitHub',   value: 'github.com/hemjaygfx'         },
                { label: 'Location', value: 'Abuja, Nigeria'           },
              ].map(({ label, value }) => (
                <div key={label} className={styles.contactItem}>
                  <span className={styles.contactLabel}>{label}</span>
                  <span className={styles.contactValue}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Contact Form ── */}
          <div className={styles.formCol}>
            {submitted ? (
              // Success state
              <div className={styles.successState}>
                <p className={styles.successIcon}>✓</p>
                <h3 className={styles.successTitle}>Message Sent!</h3>
                <p className={styles.successText}>
                  Thanks for reaching out, {formData.name}. I'll be in touch soon.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>

                <div className={styles.field}>
                  <label className={styles.label}>Name *</label>
                  <input className={styles.input} type="text" name="name"
                    placeholder="Your full name" value={formData.name}
                    onChange={handleChange} />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Email *</label>
                  <input className={styles.input} type="email" name="email"
                    placeholder="your@email.com" value={formData.email}
                    onChange={handleChange} />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Message *</label>
                  <textarea className={`${styles.input} ${styles.textarea}`}
                    name="message" placeholder="Tell me about your project..."
                    value={formData.message} onChange={handleChange} rows={5} />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;