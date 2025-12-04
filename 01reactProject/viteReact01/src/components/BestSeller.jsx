import React from "react";
import airpods from "../assets/airpods.jpg";
import headphone from "../assets/headphone.jpg";
import iphone from "../assets/iphone.jpg";
import speaker from "../assets/speaker.jpg";

const products = [
  { name: "Earphone", price: "$199.00 USD", img: airpods },
  { name: "Headphone", price: "$199.00 USD", img: headphone },
  { name: "iPhone", price: "$199.00 USD", img: iphone },
  { name: "Speaker", price: "$199.00 USD", img: speaker },
];

const BestSeller = () => {
  return (
    <section style={{ padding: "60px", textAlign: "center" }}>
      <h2 style={{ fontSize: "32px", marginBottom: "30px" }}>BEST SELLER</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          justifyContent: "center",
        }}
      >
        {products.map((item) => (
          <div
            key={item.name}
            style={{
              border: "1px solid #eee",
              padding: "20px",
              borderRadius: "10px",
              width: "220px",
            }}
          >
            <img src={item.img} width="250" />
            <h3 style={{ marginTop: "10px" }}>{item.name}</h3>
            <p style={{ color: "gray" }}>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;
