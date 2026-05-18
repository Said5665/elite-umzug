import { useState } from "react";

export default function Calculator() {
  const [rooms, setRooms] =
    useState(2);

  const [distance, setDistance] =
    useState(50);

  const price =
    rooms * 250 + distance * 4;

  return (
    <section style={styles.section}>
      <h2 style={styles.title}>
        Umzugskosten Rechner
      </h2>

      <div style={styles.card}>
        <div style={styles.field}>
          <label>
            Anzahl der Zimmer
          </label>

          <input
            type="range"
            min="1"
            max="10"
            value={rooms}
            onChange={(e) =>
              setRooms(e.target.value)
            }
            style={styles.range}
          />

          <h3>{rooms} Zimmer</h3>
        </div>

        <div style={styles.field}>
          <label>
            Entfernung (km)
          </label>

          <input
            type="range"
            min="10"
            max="500"
            value={distance}
            onChange={(e) =>
              setDistance(e.target.value)
            }
            style={styles.range}
          />

          <h3>{distance} km</h3>
        </div>

        <div style={styles.result}>
          Geschätzter Preis
          <span>
            {price}€
          </span>
        </div>

        <button style={styles.button}>
          Kostenloses Angebot
        </button>
      </div>
    </section>
  );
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

  card: {
    maxWidth: "900px",
    margin: "0 auto",
    background:
      "rgba(255,255,255,0.05)",
    border:
      "1px solid rgba(255,255,255,0.08)",
    borderRadius: "30px",
    padding: "50px",
    backdropFilter: "blur(20px)",
    transition: "0.4s",
    boxShadow:
      "0 0 45px rgba(198,164,108,0.12)",
  },

  field: {
    marginBottom: "40px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  range: {
    width: "100%",
    cursor: "pointer",
  },

  result: {
    marginTop: "50px",
    fontSize: "38px",
    textAlign: "center",
    color: "#F8FAFC",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  button: {
    marginTop: "40px",
    width: "100%",
    padding: "20px",
    borderRadius: "16px",
    border: "none",
    background: "#C6A46C",
    color: "#070B14",
    fontWeight: "700",
    fontSize: "18px",
    cursor: "pointer",
    boxShadow:
      "0 0 40px rgba(198,164,108,0.35)",
  },
}