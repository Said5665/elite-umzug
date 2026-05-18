export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.glow}></div>

      <div style={styles.grid}>
        <div>
          <h2 style={styles.logo}>
            Taskline Munich UG
          </h2>

          <p style={styles.text}>
            Premium Umzugsservice in
            Deutschland.
            <br />
            Schnell • Sicher • Modern.
          </p>
        </div>

        <div>
          <h3 style={styles.title}>
            Kontakt
          </h3>

          <p>📍 München</p>
          <p>📞 +49 176 12345678</p>
          <p>✉️ info@taskline.de</p>
        </div>

        <div>
          <h3 style={styles.title}>
            Öffnungszeiten
          </h3>

          <p>Mo - Sa</p>
          <p>08:00 - 20:00</p>
        </div>

        <div>
          <h3 style={styles.title}>
            Rechtliches
          </h3>

          <a href="#">
  Impressum
</a>

<a href="#">
  Datenschutz
</a>
        </div>
      </div>

      <div style={styles.bottom}>
        © 2026 Taskline Munich UG
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: "#070B14",
    padding: "120px 5vw 40px",
    borderTop:
      "1px solid rgba(255,255,255,0.08)",
    position: "relative",
    overflow: "hidden",
  },

  glow: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background:
      "rgba(198,164,108,0.12)",
    filter: "blur(120px)",
    top: "-100px",
    right: "-100px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(240px,1fr))",
    gap: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
    position: "relative",
    zIndex: 2,
  },

  logo: {
    color: "#C6A46C",
    marginBottom: "20px",
    fontSize: "32px",
  },

  title: {
    color: "#C6A46C",
    marginBottom: "20px",
  },

  text: {
    color: "#94A3B8",
    lineHeight: "1.8",
  },

  bottom: {
    textAlign: "center",
    marginTop: "60px",
    color: "#94A3B8",
    position: "relative",
    zIndex: 2,
  },
}