import { useState } from "react";
import Dropdown from "./components/Dropdown";
import CurrencyInput from "./components/CurrencyInput";

const cellDefs: { name: string; Component: React.ComponentType | null }[] = [
  { name: "Dropdown", Component: Dropdown },
  { name: "Input", Component: CurrencyInput },
  { name: "", Component: null },
  { name: "", Component: null },
];

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  return (
    <div
      data-theme={theme}
      style={{
        minHeight: "100vh",
        background: "var(--surface-background)",
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        position: "relative",
        padding: "64px 48px",
      }}
    >
      {/* Theme toggle */}
      <button
        onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          background: "var(--surface-secondary)",
          border: "1px solid var(--stroke-primary)",
          borderRadius: 8,
          color: "var(--content-primary)",
          fontFamily: "Inter, sans-serif",
          fontSize: 12,
          fontWeight: 500,
          padding: "6px 12px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        {theme === "dark" ? "Light Mode" : "Dark Mode"}
      </button>

      {/* Component grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          border: "1px solid var(--stroke-primary)",
          borderRadius: "var(--radius-8)",
        }}
      >
        {cellDefs.map(({ name, Component }, i) => (
          <div
            key={i}
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              aspectRatio: "1 / 1",
              borderRight: i < 3 ? "1px solid var(--stroke-primary)" : "none",
              overflow: "visible",
            }}
          >
            {name && (
              <span
                style={{
                  position: "absolute",
                  top: 12,
                  left: 12,
                  fontFamily: "Inter, sans-serif",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--content-tertiary)",
                  letterSpacing: "0.12px",
                  lineHeight: 1,
                  pointerEvents: "none",
                }}
              >
                {name}
              </span>
            )}
            {Component && <Component />}
          </div>
        ))}
      </div>
    </div>
  );
}
