import React from "react";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "2rem" }}>{children}</main>
      <footer style={{ padding: "1rem", background: "#f5f5f5", marginTop: "2rem", textAlign: "center" }}>
        <p>© 2025 Datavinci. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
