import React from "react";

const Navbar = ({ title, logo, children }) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#282c34",
        color: "white",
      }}
    >
      {/* Lado izquierdo: logo + título */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src={logo} alt="logo" style={{ width: "40px", height: "40px" }} />
        <h1 style={{ margin: 0, fontSize: "1.2rem" }}>{title}</h1>
      </div>

      {/* Lado derecho: lo que se pase como children */}
      <div style={{ display: "flex", gap: "15px" }}>
        {children}
      </div>
    </nav>
  );
};

export default Navbar;
