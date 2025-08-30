import React from "react";

export function Button({ children, variant = "primary" }) {
  return (
    <button className={`btn btn-${variant}`}>
      {children}
    </button>
  );
}
