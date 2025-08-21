// src/App.jsx
import React from "react";
import Navbar from "./Navbar"; 

function App() {
  return (
    <div>
      <Navbar title="Mi Sitio" logo="/logo.png">
        <a href="/" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="/about" style={{ color: "white", textDecoration: "none" }}>About</a>
        <a href="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </Navbar>

      <main style={{ padding: "2rem", color: "#333" }}>
        <h2>Contenido de ejemplo</h2>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet itaque laboriosam quod quaerat! Animi, voluptatem quas quidem expedita voluptate quia maxime eius facere dignissimos magni recusandae temporibus reiciendis velit voluptatum?</p>
      </main>
    </div>
  );
}

export default App;
