import React, { useState } from "react";

export default function Faculty3DCard({ faculty }) {
  const [tilt, setTilt] = useState({ rx: 8, ry: -12 });

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches?.[0]?.clientX ?? e.clientX;
    const clientY = e.touches?.[0]?.clientY ?? e.clientY;
    const px = (clientX - rect.left) / rect.width - 0.5;
    const py = (clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 24).toFixed(1)),
      ry: Number((px * 28).toFixed(1)),
    });
  }

  function handleReset() {
    setTilt({ rx: 8, ry: -12 });
  }

  return (
    <div style={{ perspective: "900px", margin: "12px 0" }}>
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleReset}
        onTouchMove={handleMove}
        onTouchEnd={handleReset}
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 140ms ease-out",
          background: `linear-gradient(135deg, ${faculty.accent} 0%, #0f172a 100%)`,
          color: "#ffffff",
          borderRadius: "16px",
          padding: "16px",
          boxShadow: "0 16px 32px rgba(15, 23, 42, 0.28)",
          border: "1px solid rgba(255,255,255,0.18)",
          userSelect: "none",
        }}
      >
        <div
          style={{
            transform: "translateZ(26px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              background: "rgba(255,255,255,0.18)",
              padding: "4px 10px",
              borderRadius: "999px",
            }}
          >
            3D PREVIEW • {faculty.badgeText}
          </span>
          <strong style={{ fontSize: "13px" }}>+{faculty.points} PTS</strong>
        </div>

        {/* CSS 3D architectural block representation */}
        <div
          style={{
            transform: "translateZ(42px)",
            margin: "16px auto 12px",
            width: "148px",
            height: "74px",
            borderRadius: "10px",
            background: "rgba(255, 255, 255, 0.14)",
            border: "1px solid rgba(255, 255, 255, 0.35)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
          }}
        >
          <div style={{ fontSize: "11px", opacity: 0.85 }}>{faculty.campus}</div>
          <div style={{ fontSize: "15px", fontWeight: 700, marginTop: 2 }}>
            {faculty.name}
          </div>
        </div>

        <p
          style={{
            transform: "translateZ(18px)",
            fontSize: "13px",
            lineHeight: 1.4,
            margin: 0,
            color: "#e2e8f0",
          }}
        >
          {faculty.landmarkHint}
        </p>
        <small
          style={{
            transform: "translateZ(12px)",
            display: "block",
            marginTop: 8,
            color: "#cbd5e1",
          }}
        >
          Drag or tilt card to inspect 3D depth
        </small>
      </div>
    </div>
  );
}
