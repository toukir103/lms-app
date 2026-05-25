"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/dashboard", label: "🏠 Dashboard" },
  { href: "/dashboard/courses", label: "📚 My Courses" },
  { href: "/dashboard/progress", label: "📊 Progress" },
];

const colors = {
  primary: "#0047FF",
  dark: "#021B44",
  border: "#B7D4FF",
  lightText: "#64748B",
};

export default function DesktopNav({
  userName,
  userEmail,
}: {
  userName: string;
  userEmail: string;
}) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!isDesktop) return null; // ✅ Mobile এ কিছুই render হবে না

  const avatarLetter = userName?.charAt(0).toUpperCase();

  return (
    <>
      {/* Nav Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              padding: "7px 12px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 500,
              color: colors.dark,
              textDecoration: "none",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#EFF6FF")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "transparent")
            }
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right Side: User Info + Avatar + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* User Info */}
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: colors.dark,
              margin: 0,
            }}
          >
            {userName}
          </p>
          <p style={{ fontSize: "11px", color: colors.lightText, margin: 0 }}>
            {userEmail}
          </p>
        </div>

        {/* Avatar */}
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            backgroundColor: colors.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "13px",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {avatarLetter}
        </div>

        {/* Divider */}
        <div
          style={{
            width: "1px",
            height: "20px",
            backgroundColor: colors.border,
          }}
        />

        {/* Logout */}
        <Link
          href="/api/auth/signout"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "7px 14px",
            borderRadius: "8px",
            fontSize: "13px",
            fontWeight: 500,
            color: colors.primary,
            border: `0.5px solid ${colors.border}`,
            textDecoration: "none",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#EFF6FF")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "transparent")
          }
        >
          🚪 Logout
        </Link>
      </div>
    </>
  );
}
