export default function Services() {
  return (
    <section
      data-aos="fade-up"
      id="services"
      style={styles.section}
    >
      <h2 style={styles.title}>
        Unsere Leistungen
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
          <div style={styles.icon}>
            🏠
          </div>

          <h3>Wohnungsumzug</h3>

          <p>
            Professionelle private Umzüge
            in ganz Deutschland.
          </p>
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
          <div style={styles.icon}>
            🏢
          </div>

          <h3>Büroumzug</h3>

          <p>
            Moderner Firmenumzug ohne
            Stress.
          </p>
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
          <div style={styles.icon}>
            🚛
          </div>

          <h3>Transport</h3>

          <p>
            Sicherer Möbeltransport mit
            Premium Service.
          </p>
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
          <div style={styles.icon}>
            🛡️
          </div>

          <h3>Versicherung</h3>

          <p>
            Ihr Umzug ist vollständig
            versichert.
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

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(280px,1fr))",
    gap: "30px",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  card: {
    background:
      "rgba(255,255,255,0.04)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "28px",
    padding: "40px",
    backdropFilter: "blur(18px)",
    transition: "0.4s",
    cursor: "pointer",
    boxShadow:
      "0 0 0 rgba(198,164,108,0)",
  },

  icon: {
    fontSize: "60px",
    marginBottom: "20px",
  },
}