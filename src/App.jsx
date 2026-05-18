import { useEffect, useState } from "react";

import heroImage from "./assets/hero.jpg";
import Gallery from "./components/Gallery";
import ScrollProgress from "./components/ScrollProgress";

import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import WhatsappButton from "./components/WhatsappButton";
import Services from "./components/Services";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Calculator from "./components/Calculator";
import Timeline from "./components/Timeline";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] =
    useState(true);

  const [mousePosition, setMousePosition] =
    useState({
      x: 0,
      y: 0,
    });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ScrollProgress />

      <Navbar />

      <WhatsappButton />

      <div
        style={{
          position: "fixed",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background:
            "rgba(198,164,108,0.12)",
          filter: "blur(120px)",
          left: mousePosition.x - 175,
          top: mousePosition.y - 175,
          pointerEvents: "none",
          zIndex: 1,
          transition: "0.08s",
        }}
      />

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "140px 5vw 80px",
          overflowX: "hidden",
          position: "relative",

          backgroundImage: `
            linear-gradient(
              rgba(7,11,20,0.78),
              rgba(15,23,42,0.88)
            ),
            url(${heroImage})
          `,

          backgroundSize: "cover",

          backgroundPosition: "center",
        }}
      >
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background:
                "rgba(255,255,255,0.25)",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `particleFloat ${
                6 + i
              }s infinite ease-in-out`,
            }}
          />
        ))}

        <div
          style={{
            position: "absolute",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "rgba(198,164,108,0.18)",
            filter: "blur(120px)",
            top: "120px",
            left: "-100px",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "rgba(255,255,255,0.08)",
            filter: "blur(120px)",
            bottom: "50px",
            right: "-100px",
          }}
        />

        <div
          style={{
            maxWidth: "1200px",
            width: "100%",
            background:
              "rgba(255,255,255,0.05)",
            border:
              "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(25px)",
            borderRadius: "40px",
            padding:
              "clamp(40px,6vw,90px)",
            textAlign: "center",
            boxShadow:
              "0 25px 120px rgba(0,0,0,0.45)",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: "90px",
              animation:
                "float 3s ease-in-out infinite",
              filter:
                "drop-shadow(0 0 35px rgba(198,164,108,0.45))",
            }}
          >
            🚚
          </div>

          <h1
            style={{
              fontSize:
                "clamp(48px,7vw,110px)",
              color: "#C6A46C",
              textShadow:
                "0 0 30px rgba(198,164,108,0.35)",
              marginTop: "20px",
              lineHeight: "1",
            }}
          >
            Taskline Munich UG
          </h1>

          <h2
            style={{
              fontSize:
                "clamp(24px,3vw,50px)",
              marginTop: "20px",
              color: "#F8FAFC",
            }}
          >
            <span className="typing">
              Premium Umzugsservice
            </span>
          </h2>

          <p
            style={{
              marginTop: "30px",
              color: "#94A3B8",
              fontSize: "20px",
              lineHeight: "1.7",
            }}
          >
            Professionelle Umzüge in ganz
            Deutschland.
            <br />
            Schnell • Sicher • Premium.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              marginTop: "40px",
            }}
          >
            <button
              style={{
                padding: "18px 34px",
                borderRadius: "16px",
                border: "none",
                background: "#C6A46C",
                color: "#070B14",
                fontWeight: "700",
                cursor: "pointer",
                fontSize: "16px",
                boxShadow:
                  "0 0 40px rgba(198,164,108,0.35)",
                transition: "0.4s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-5px) scale(1.03)";

                e.currentTarget.style.boxShadow =
                  "0 0 55px rgba(198,164,108,0.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0px) scale(1)";

                e.currentTarget.style.boxShadow =
                  "0 0 40px rgba(198,164,108,0.35)";
              }}
            >
              Kostenloses Angebot
            </button>

            <button
              style={{
                padding: "18px 34px",
                borderRadius: "16px",
                border:
                  "1px solid rgba(255,255,255,0.2)",
                background: "transparent",
                color: "white",
                cursor: "pointer",
                fontSize: "16px",
                transition: "0.4s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-5px) scale(1.03)";

                e.currentTarget.style.boxShadow =
                  "0 0 40px rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0px) scale(1)";

                e.currentTarget.style.boxShadow =
                  "none";
              }}
            >
              WhatsApp
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(220px,1fr))",
              gap: "20px",
              marginTop: "70px",
            }}
          >
            {[
              {
                number: "1200+",
                text: "Zufriedene Kunden",
              },
              {
                number: "24/7",
                text: "Premium Support",
              },
              {
                number: "4.9★",
                text: "Kundenbewertungen",
              },
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  background:
                    "rgba(255,255,255,0.04)",
                  padding: "30px",
                  borderRadius: "24px",
                  border:
                    "1px solid rgba(255,255,255,0.06)",
                  transition: "0.4s",
                  cursor: "pointer",
                }}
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
                <h2
                  style={{
                    color: "#C6A46C",
                    fontSize: "42px",
                  }}
                >
                  {item.number}
                </h2>

                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Services />

      <Reviews />

      <Gallery />

      <FAQ />

      <Calculator />

      <Timeline />

      <ContactForm />

      <Footer />

      <style>
        {`
          .typing {
            overflow: hidden;
            white-space: nowrap;
            border-right:
              3px solid #C6A46C;
            width: 0;
            display: inline-block;
            animation:
              typing 4s steps(30, end)
                forwards,
              blink 0.8s infinite;
          }

          @keyframes typing {
            from {
              width: 0;
            }

            to {
              width: 100%;
            }
          }

          @keyframes blink {
            50% {
              border-color: transparent;
            }
          }

          @keyframes float {
            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-12px);
            }

            100% {
              transform: translateY(0px);
            }
          }

          @keyframes pulseWhatsapp {
            0% {
              transform: scale(1);
            }

            50% {
              transform: scale(1.1);
            }

            100% {
              transform: scale(1);
            }
          }

          @keyframes particleFloat {
            0% {
              transform:
                translateY(0px)
                translateX(0px);
              opacity: 0.2;
            }

            50% {
              transform:
                translateY(-20px)
                translateX(10px);
              opacity: 1;
            }

            100% {
              transform:
                translateY(0px)
                translateX(0px);
              opacity: 0.2;
            }
          }
        `}
      </style>
    </>
  );
}