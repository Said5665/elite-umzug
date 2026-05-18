export default function Reviews() {
  return (
    <section
      id="reviews"
      style={styles.section}
    >
      <h2 style={styles.title}>
        Kundenbewertungen
      </h2>

      <div style={styles.grid}>
        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px)";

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
          <div style={styles.stars}>
            ★★★★★
          </div>

          <p>
            Sehr professionell und
            pünktlich. Beste Umzugsfirma
            in München.
          </p>

          <h4>— Michael B.</h4>
        </div>

        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px)";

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
          <div style={styles.stars}>
            ★★★★★
          </div>

          <p>
            Modernes Team und fairer
            Preis. Sehr zufrieden.
          </p>

          <h4>— Sarah K.</h4>
        </div>

        <div
          style={styles.card}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px)";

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
          <div style={styles.stars}>
            ★★★★★
          </div>

          <p>
            Premium Service und schnelle
            Arbeit.
          </p>

          <h4>— Daniel M.</h4>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: "120px 5vw",
    background:
      "linear-gradient(to bottom,#0F172A,#070B14)",
  },

  title: {
    textAlign: "center",
    color: "#C6A46C",
    fontSize: "clamp(38px,5vw,70px)",
    marginBottom: "70px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(300px,1fr))",
    gap: "30px",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  card: {
    background:
      "rgba(255,255,255,0.05)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "28px",
    padding: "40px",
    backdropFilter: "blur(18px)",
    lineHeight: "1.8",
    transition: "0.4s",
    cursor: "pointer",
    boxShadow:
      "0 0 0 rgba(198,164,108,0)",
  },

  stars: {
    color: "#C6A46C",
    fontSize: "24px",
    marginBottom: "20px",
  },
}