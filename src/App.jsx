import { useRef } from "react";

// ===== CHILD COMPONENT (React 19 — no forwardRef) =====
const Child = ({ ref }) => {
  const handleClick = () => {
    alert("🚀 Child Button Triggered!");
  };

  return (
    <div style={styles.card}>
      <div style={styles.badge}>CHILD COMPONENT</div>
      <h2 style={styles.cardTitle}>Child Button</h2>
      <p style={styles.cardDesc}>This button can be triggered from the Parent using ref</p>
      <button ref={ref} onClick={handleClick} style={styles.childBtn}>
        ⚡ Child Button
      </button>
    </div>
  );
};

// ===== PARENT COMPONENT =====
export default function App() {
  const childBtnRef = useRef();

  return (
    <div style={styles.root}>
      <h1 style={styles.title}>Ref Button Control</h1>
      <p style={styles.subtitle}>React 19 — No <code style={styles.code}>forwardRef</code> needed</p>

      <div style={styles.layout}>
        {/* PARENT CARD */}
        <div style={styles.card}>
          <div style={styles.badge}>PARENT COMPONENT</div>
          <h2 style={styles.cardTitle}>Parent Controls</h2>
          <p style={styles.cardDesc}>Click below to trigger the Child's button via <strong>ref</strong></p>
          <button
            style={styles.parentBtn}
            onClick={() => childBtnRef.current?.click()}
          >
            👆 Trigger Child Button
          </button>
        </div>

        {/* ARROW */}
        <div style={styles.arrow}>
          <div style={styles.arrowLine} />
          <div style={styles.arrowLabel}>ref.click()</div>
          <div style={styles.arrowLine} />
        </div>

        {/* CHILD CARD */}
        <Child ref={childBtnRef} />
      </div>

      {/* CODE SNIPPET */}
      <pre style={styles.pre}>{`// React 19 ✅
const Child = ({ ref }) => (
  <button ref={ref} onClick={...}>Child Btn</button>
);

// Parent
const childRef = useRef();
<Child ref={childRef} />
<button onClick={() => childRef.current.click()}>
  Trigger Child
</button>`}</pre>
    </div>
  );
}

// ===== STYLES =====
const styles = {
  root: {
    minHeight: "100vh",
    background: "#0f0f13",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    fontFamily: "'Courier New', monospace",
    color: "#e2e8f0",
  },
  title: {
    fontSize: "2.2rem",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "#f8fafc",
    margin: "0 0 0.3rem",
  },
  subtitle: {
    color: "#94a3b8",
    marginBottom: "2.5rem",
    fontSize: "0.95rem",
  },
  code: {
    background: "#1e293b",
    padding: "2px 7px",
    borderRadius: "4px",
    color: "#7dd3fc",
    fontSize: "0.9em",
  },
  layout: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "2rem",
  },
  card: {
    background: "#1a1a24",
    border: "1px solid #2d2d3d",
    borderRadius: "16px",
    padding: "2rem",
    width: "240px",
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  },
  badge: {
    display: "inline-block",
    fontSize: "0.65rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    background: "#1e293b",
    color: "#7dd3fc",
    padding: "3px 10px",
    borderRadius: "999px",
    marginBottom: "1rem",
    border: "1px solid #334155",
  },
  cardTitle: {
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#f1f5f9",
    margin: "0 0 0.5rem",
  },
  cardDesc: {
    fontSize: "0.8rem",
    color: "#64748b",
    marginBottom: "1.5rem",
    lineHeight: 1.5,
  },
  parentBtn: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.65rem 1.2rem",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    width: "100%",
    boxShadow: "0 4px 15px rgba(99,102,241,0.35)",
  },
  childBtn: {
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.65rem 1.2rem",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    width: "100%",
    boxShadow: "0 4px 15px rgba(16,185,129,0.35)",
  },
  arrow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    color: "#475569",
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.05em",
  },
  arrowLine: {
    width: "1px",
    height: "30px",
    background: "linear-gradient(to bottom, transparent, #475569, transparent)",
  },
  arrowLabel: {
    background: "#1e293b",
    border: "1px solid #334155",
    padding: "3px 8px",
    borderRadius: "6px",
    color: "#f59e0b",
    whiteSpace: "nowrap",
  },
  pre: {
    background: "#0d1117",
    border: "1px solid #21262d",
    borderRadius: "12px",
    padding: "1.5rem",
    fontSize: "0.78rem",
    color: "#7dd3fc",
    lineHeight: 1.8,
    textAlign: "left",
    maxWidth: "480px",
    width: "100%",
    overflowX: "auto",
  },
};