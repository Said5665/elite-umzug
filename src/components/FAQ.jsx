export default function FAQ() {
  return (
    <section
      id="faq"
      style={styles.section}
    >
      <h2 style={styles.title}>
        Häufige Fragen
      </h2>

      <div style={styles.container}>
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-8px)";

            e.currentTarget.style.boxShadow =
              "0 0 45px rgba(198,164,108,0.35)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)";

            e.currentTarget.style.boxShadow =
              "0 0 0 rgba(198,164,108,0)";
          }}
        >
          <h3>
            Wie schnell bekommen wir ein
            Angebot?
          </h3>

          <p>
            Innerhalb von 24 Stunden.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-8px)";

            e.currentTarget.style.boxShadow =
              "0 0 45px rgba(198,164,108,0.35)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)";

            e.currentTarget.style.boxShadow =
              "0 0 0 rgba(198,164,108,0)";
          }}
        >
          <h3>
            Ist der Umzug versichert?
          </h3>

          <p>
            Ja, alle Transporte sind
            vollständig versichert.
          </p>
        </div>

        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-8px)";

            e.currentTarget.style.boxShadow =
              "0 0 45px rgba(198,164,108,0.35)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)";

            e.currentTarget.style.boxShadow =
              "0 0 0 rgba(198,164,108,0)";
          }}
        >
          <h3>
            Arbeiten Sie deutschlandweit?
          </h3>

          <p>
            Ja, wir arbeiten in ganz
            Deutschland.
          </p>
        </div>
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
    textAlign: "center",
    color: "#C6A46C",
    fontSize: "clamp(38px,5vw,70px)",
    marginBottom: "70px",
  },

  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "25px",
  },

  card: {
    background:
      "rgba(255,255,255,0.05)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "24px",
    padding: "35px",
    lineHeight: "1.8",
    backdropFilter: "blur(18px)",
    transition: "0.4s",
    cursor: "pointer",
    boxShadow:
      "0 0 0 rgba(198,164,108,0)",
  },
}