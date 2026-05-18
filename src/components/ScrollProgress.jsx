import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scroll, setScroll] =
    useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement
          .scrollHeight -
        window.innerHeight;

      const current =
        (window.scrollY / total) *
        100;

      setScroll(current);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "4px",
        width: `${scroll}%`,
        background: "#C6A46C",
        zIndex: 9999999,
        boxShadow:
          "0 0 20px rgba(198,164,108,0.6)",
      }}
    />
  )
}