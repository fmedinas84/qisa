"use client";

import { useEffect, useState } from "react";

export default function FloatingAction({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 0);

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return visible ? <div className="floating-action">{children}</div> : null;
}
