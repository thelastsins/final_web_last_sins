"use client";

export default function AnimatedHero() {
  return (
    <section id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",

        background: "linear-gradient(180deg,#050505,#101010,#050505)",

      }}
    >
      <h1
        style={{
          animation: "fadeUp .8s ease",

          lineHeight: 1,

          marginBottom: "30px",
        }}
      >
        <span
          style={{
            display: "block",

            fontFamily: "var(--font-blackops)",

            color: "#FFFFFF",

            fontSize: "82px",

            letterSpacing: "6px",
          }}
        >
          THE LAST
        </span>

        <span
          style={{
            display: "block",

            fontFamily: "'Cormorant Upright', serif",

            color: "#660606",

            fontSize: "92px",

            letterSpacing: "8px",

            animation:
              "bloodPulse 4s infinite,titleGlow 4s infinite",
          }}
        >
          SINS
        </span>
      </h1>

      <p
        style={{
          animation: "fadeUp 1.2s ease",

          color: "#d6d6d6",

          fontFamily: "'Cardo', serif",

          fontSize: "22px",

          maxWidth: "750px",

          lineHeight: 1.8,

          marginBottom: "45px",
        }}
      >
        Beneath every virtue lies a single{" "}
        <span
          style={{
            color: "#660606",

            fontWeight: "bold",
          }}
        >
          sin.
        </span>
      </p>

      <button className="hero-button">
        Begin Reading →
      </button>
    </section>
  );
}