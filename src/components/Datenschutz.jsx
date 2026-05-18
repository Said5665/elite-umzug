export default function Datenschutz() {
  return (
    <section style={styles.section}>
      <h2 style={styles.title}>
        Datenschutz
      </h2>

      <div style={styles.card}>
        <p>
          Wir respektieren Ihre
          Privatsphäre.
        </p>

        <p>
          Ihre Daten werden sicher
          verarbeitet und nicht an
          Dritte weitergegeben.
        </p>

        <p>
          Kontaktformulare dienen nur
          zur Bearbeitung Ihrer Anfrage.
        </p>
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
    color: "#C6A46C",
    textAlign: "center",
    fontSize: "48px",
    marginBottom: "50px",
  },

  card: {
    maxWidth: "900px",
    margin: "0 auto",
    background:
      "rgba(255,255,255,0.05)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    padding: "50px",
    borderRadius: "30px",
    lineHeight: "2",
  },
}