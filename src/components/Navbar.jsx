import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          🚚 Taskline Munich
        </div>

        <div style={styles.desktopLinks}>
          <a href="#services" style={styles.link}>
            Leistungen
          </a>

          <a href="#reviews" style={styles.link}>
            Bewertungen
          </a>

          <a href="#faq" style={styles.link}>
            FAQ
          </a>

          <a href="#contact" style={styles.link}>
            Kontakt
          </a>

          <button style={styles.button}>
            Angebot
          </button>
        </div>

        <div
          style={styles.burger}
          onClick={() =>
            setOpen(!open)
          }
        >
          ☰
        </div>
      </nav>

      {open && (
        <div style={styles.mobileMenu}>
          <a
            href="#services"
            style={styles.mobileLink}
            onClick={() =>
              setOpen(false)
            }
          >
            Leistungen
          </a>

          <a
            href="#reviews"
            style={styles.mobileLink}
            onClick={() =>
              setOpen(false)
            }
          >
            Bewertungen
          </a>

          <a
            href="#faq"
            style={styles.mobileLink}
            onClick={() =>
              setOpen(false)
            }
          >
            FAQ
          </a>

          <a
            href="#contact"
            style={styles.mobileLink}
            onClick={() =>
              setOpen(false)
            }
          >
            Kontakt
          </a>
        </div>
      )}
    </>
  )
}

const styles = {
  nav: {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "92%",
    maxWidth: "1400px",
    padding: "18px 35px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background:
      "rgba(255,255,255,0.05)",
    backdropFilter: "blur(22px)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "24px",
    zIndex: 99999,
    boxShadow:
      "0 10px 40px rgba(0,0,0,0.25)",
  },

  logo: {
    color: "#C6A46C",
    fontSize: "28px",
    fontWeight: "700",
  },

  desktopLinks: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
  },

  link: {
    color: "#F8FAFC",
    textDecoration: "none",
    fontSize: "16px",
  },

  button: {
    padding: "14px 26px",
    borderRadius: "14px",
    border: "none",
    background: "#C6A46C",
    color: "#070B14",
    fontWeight: "700",
    cursor: "pointer",
  },

  burger: {
    display: "none",
    color: "white",
    fontSize: "32px",
    cursor: "pointer",
  },

  mobileMenu: {
    position: "fixed",
    top: "100px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "92%",
    background:
      "rgba(255,255,255,0.06)",
    backdropFilter: "blur(22px)",
    borderRadius: "24px",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    zIndex: 99998,
    border:
      "1px solid rgba(255,255,255,0.08)",
  },

  mobileLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "20px",
  },
}

if (window.innerWidth < 900) {
  styles.desktopLinks.display = "none";
  styles.burger.display = "block";
}