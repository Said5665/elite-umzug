export default function WhatsappButton() {
  return (
    <a
      href="https://wa.me/4917612345678"
      target="_blank"
      rel="noreferrer"
      style={styles.button}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform =
          "scale(1.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "scale(1)";
      }}
    >
      💬
    </a>
  )
}

const styles = {
  button: {
    position: "fixed",
    right: "25px",
    bottom: "25px",
    width: "72px",
    height: "72px",
    borderRadius: "50%",
    background: "#25D366",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "34px",
    textDecoration: "none",
    zIndex: 999999,
    boxShadow:
      "0 0 40px rgba(37,211,102,0.5)",
    transition: "0.3s",
    animation:
      "pulseWhatsapp 2s infinite",
  },
}
