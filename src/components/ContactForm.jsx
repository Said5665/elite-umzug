import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] =
    useState({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const sendWhatsApp = () => {
    const text = `
Neue Umzugsanfrage

Name: ${form.name}

E-Mail: ${form.email}

Telefon: ${form.phone}

Nachricht:
${form.message}
`;

    window.open(
      `https://wa.me/491772481537?text=${encodeURIComponent(
        text
      )}`
    );
  };

  return (
    <section
      id="contact"
      data-aos="fade-up"
      style={styles.section}
    >
      <h2 style={styles.title}>
        Kostenloses Angebot
      </h2>

      <div style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Ihr Name"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="E-Mail"
          style={styles.input}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Telefonnummer"
          style={styles.input}
          onChange={handleChange}
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Beschreiben Sie Ihren Umzug..."
          style={styles.textarea}
          onChange={handleChange}
        />

        <button
          style={styles.button}
          onClick={sendWhatsApp}
        >
          Anfrage senden
        </button>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: "120px 5vw",
    background:
      "linear-gradient(to bottom,#070B14,#0F172A)",
  },

  title: {
    textAlign: "center",
    color: "#C6A46C",
    fontSize: "clamp(38px,5vw,70px)",
    marginBottom: "70px",
  },

  form: {
    maxWidth: "900px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    background:
      "rgba(255,255,255,0.05)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "30px",
    padding: "50px",
    backdropFilter: "blur(20px)",
  },

  input: {
    padding: "18px",
    borderRadius: "14px",
    border:
      "1px solid rgba(255,255,255,0.1)",
    background:
      "rgba(255,255,255,0.04)",
    color: "white",
    fontSize: "16px",
  },

  textarea: {
    padding: "18px",
    borderRadius: "14px",
    border:
      "1px solid rgba(255,255,255,0.1)",
    background:
      "rgba(255,255,255,0.04)",
    color: "white",
    fontSize: "16px",
    resize: "none",
  },

  button: {
    padding: "20px",
    borderRadius: "16px",
    border: "none",
    background: "#C6A46C",
    color: "#070B14",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "18px",
    boxShadow:
      "0 0 40px rgba(198,164,108,0.35)",
  },
}