import React from "react";
import earbuds from "../assets/earbuds.jpg";
import headphone from "../assets/headphone.jpg";
import macbook from "../assets/macbook.jpg";

const category = [
  { title: "Headphone", img: headphone },
  { title: "Earbuds", img: earbuds },
  { title: "Macbook", img: macbook },
];

const Category = () => {
  return (
    <section style={{ padding: "60px", textAlign: "center" }}>
      <h2 style={{ fontSize: "32px", marginBottom: "40px" }}>
        SHOP BY CATEGORY
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          gap: "80px",
        }}
      >
        {category.map((cat) => (
          <div key={cat.name} style={{ textAlign: "center" }}>
            <img
              src={cat.img}
              alt={cat.name}
              style={{
                width: "280px",
                height: "220px",
                objectFit: "contain",
                display: "block",
                margin: "0 auto",
              }}
            />
            <h3 style={{ marginTop: "15px", fontSize: "20px" }}>
              {cat.title} →
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
