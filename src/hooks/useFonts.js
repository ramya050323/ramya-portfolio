import { useEffect } from "react";

/**
 * Injects the Orbitron / Space Grotesk / JetBrains Mono Google Fonts stylesheet
 * once per page load. Safe to call from multiple components.
 */
export function useFonts() {
  useEffect(() => {
    const id = "portfolio-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);
  }, []);
}
