import React from "react";

const Navbar = () => {
  return (
    <>
      <div
        style={{
          width: "100%",
          background: "#9a9797ff",
          textAlign: "center",
          padding: "6px 0",
          fontSize: "14px",
        }}
      >
        Free shipping for all orders over $100
      </div>
      <nav
        style={{
          display: "flex",
          padding: "20px 60px",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #eee",
        }}
      >
        <div className="logo" style={{ fontSize: "26px", fontWeight: "700" }}>
          Skynexes
          
        </div>
      </nav>
    </>
  );
};

export default Navbar;
