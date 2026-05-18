export default function Loader() {
  return (
    <div style={styles.loader}>
      <div style={styles.logo}>
        🚚
      </div>

      <h1 style={styles.title}>
        Taskline Munich UG
      </h1>
    </div>
  )
}

const styles = {
  loader: {
    position: "fixed",
    inset: 0,
    background:
      "linear-gradient(to bottom,#070B14,#0F172A)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999999,
  },

  logo: {
    fontSize: "90px",
    animation:
      "float 2s ease-in-out infinite",
    filter:
      "drop-shadow(0 0 35px rgba(198,164,108,0.45))",
  },

  title: {
    marginTop: "20px",
    color: "#C6A46C",
    fontSize: "42px",
    textShadow:
      "0 0 30px rgba(198,164,108,0.35)",
  },
}