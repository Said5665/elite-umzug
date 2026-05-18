export default function Timeline() {
  const steps = [
    "Anfrage",
    "Planung",
    "Transport",
    "Umzug",
    "Übergabe",
  ];

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>
        So funktioniert es
      </h2>

      <div style={styles.timeline}>
        {steps.map((step, index) => (
          <div
            key={index}
            style={styles.item}
          >
            <div style={styles.circle}>
              {index + 1}
            </div>

            <h3>{step}</h3>
          </div>
        ))}
      </div>
    </section>
  );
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

  timeline: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(180px,1fr))",
    gap: "30px",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  item: {
    textAlign: "center",
    background:
      "rgba(255,255,255,0.05)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    padding: "40px 20px",
    borderRadius: "28px",
    backdropFilter: "blur(18px)",
  },

  circle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#C6A46C",
    color: "#070B14",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "32px",
    fontWeight: "700",
    margin: "0 auto 25px",
  },
}