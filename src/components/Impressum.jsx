export default function Impressum() {
  return (
    <section style={styles.section}>
      <h2 style={styles.title}>
        Impressum
      </h2>

      <div style={styles.card}>
        <p>
          Taskline Munich UG
        </p>

        <p>
          München, Deutschland
        </p>

        <p>
          E-Mail:
          info@taskline.de
        </p>

        <p>
          Telefon:
          +49 176 12345678
        </p>

        <p>
          Geschäftsführer:
          Said
        </p>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: "120px 5vw",
    background: "#0F172A",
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