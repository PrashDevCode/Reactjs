import React from "react";
import heroImg from "../assets/hero-headphone1.jpg";
import model from "../assets/model.jpg";

const Hero = () => {
  return (
    <section
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "80px 60px",
        alignItems: "center",
      }}
    >
      <img src={heroImg} width="300" />

      <div style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "46px" }}>EARPHONE BUNDLE</h1>
        <p style={{ fontSize: "18px", marginTop: "10px" }}>
          iPhone, Earphone, Macbook, iMac & Speaker Available
        </p>
        <button
          style={{
            marginTop: "20px",
            background: "black",
            padding: "12px 30px",
            color: "white",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Shop Now
        </button>
      </div>

      <img src={model} width="300" />
    </section>
  );
};

export default Hero;
