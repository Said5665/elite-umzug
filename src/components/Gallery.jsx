import truck from "../assets/truck.jpg";
import workers from "../assets/workers.jpg";
import office from "../assets/office.jpg";

export default function Gallery() {
  const items = [
    {
      image: truck,
      title: "Premium Transport",
    },

    {
      image: workers,
      title: "Professionelles Team",
    },

    {
      image: office,
      title: "Moderne Planung",
    },
  ];

  return (
    <section
      data-aos="fade-up"
      style={styles.section}
    >
      <h2 style={styles.title}>
        Unsere Qualität
      </h2>

      <div style={styles.grid}>
        {items.map((item, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0px)";
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={styles.image}
            />

            <div style={styles.overlay}>
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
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
      "repeat(auto-fit,minmax(320px,1fr))",
    gap: "30px",
    maxWidth: "1400px",
    margin: "0 auto",
  },

  card: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "30px",
    height: "420px",
    cursor: "pointer",
    transition: "0.4s",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to top,rgba(0,0,0,0.7),transparent)",
    display: "flex",
    alignItems: "flex-end",
    padding: "30px",
    color: "white",
    fontSize: "28px",
    fontWeight: "700",
  },
}