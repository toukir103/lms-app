"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/dashboard", icon: "🏠", label: "Dashboard" },
  { href: "/dashboard/courses", icon: "📚", label: "My Courses" },
  { href: "/dashboard/progress", icon: "📊", label: "Progress" },
];

export default function MobileDrawer({
  userName,
  userEmail,
}: {
  userName: string;
  userEmail: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!isMobile) return null; // ✅ Desktop এ কিছুই render হবে না

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "5px",
          width: "36px",
          height: "36px",
          borderRadius: "8px",
          border: "0.5px solid #B7D4FF",
          background: "transparent",
          cursor: "pointer",
          padding: "0",
        }}
      >
        <span
          style={{
            display: "block",
            width: "18px",
            height: "1.5px",
            background: "#021B44",
            borderRadius: "2px",
          }}
        />
        <span
          style={{
            display: "block",
            width: "18px",
            height: "1.5px",
            background: "#021B44",
            borderRadius: "2px",
          }}
        />
        <span
          style={{
            display: "block",
            width: "18px",
            height: "1.5px",
            background: "#021B44",
            borderRadius: "2px",
          }}
        />
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
        />
      )}

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100%",
          width: "280px",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#FFFFFF",
          borderLeft: "0.5px solid #B7D4FF",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease-in-out",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            height: "60px",
            borderBottom: "0.5px solid #B7D4FF",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 900,
              letterSpacing: "0.12em",
              color: "#0047FF",
            }}
          >
            EAAC
          </span>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              width: "28px",
              height: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "6px",
              border: "0.5px solid #B7D4FF",
              background: "transparent",
              cursor: "pointer",
              color: "#64748B",
              fontSize: "14px",
            }}
          >
            ✕
          </button>
        </div>

        {/* User Info */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "16px 20px",
            borderBottom: "0.5px solid #B7D4FF",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#0047FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: "16px",
              flexShrink: 0,
            }}
          >
            {userName?.charAt(0).toUpperCase()}
          </div>
          <div style={{ minWidth: 0 }}>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#021B44",
                margin: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {userName}
            </p>
            <p
              style={{
                fontSize: "12px",
                color: "#64748B",
                margin: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {userEmail}
            </p>
          </div>
        </div>

        {/* Nav Links */}
        <nav
          style={{
            flex: 1,
            padding: "8px 12px",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 12px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 500,
                color: "#021B44",
                textDecoration: "none",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#EFF6FF")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "transparent")
              }
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div style={{ padding: "12px", borderTop: "0.5px solid #B7D4FF" }}>
          <Link
            href="/api/auth/signout"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 500,
              color: "#0047FF",
              border: "0.5px solid #B7D4FF",
              textDecoration: "none",
            }}
          >
            🚪 Logout
          </Link>
        </div>
      </div>
    </>
  );
}
