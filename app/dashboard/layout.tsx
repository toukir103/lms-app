import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import DesktopNav from "./components/DesktopNav";
import MobileDrawer from "./components/MobileDrawer";

const colors = {
  background: "#F4F8FF",
  primary: "#0047FF",
  dark: "#021B44",
  card: "#FFFFFF",
  border: "#B7D4FF",
  text: "#0F172A",
  lightText: "#64748B",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  const userName = session.user?.name ?? "";
  const userEmail = session.user?.email ?? "";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: colors.background,
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
          height: "60px",
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: colors.card,
          borderBottom: `0.5px solid ${colors.border}`,
        }}
      >
        {/* Logo */}
        <Link href="/dashboard" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 900,
              letterSpacing: "0.12em",
              color: colors.primary,
            }}
          >
            EAAC
          </span>
        </Link>

        {/* Desktop Nav + Settings link */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link
            href="/dashboard/settings"
            style={{
              color: colors.primary,
              fontWeight: 600,
              textDecoration: "none",
              fontSize: "14px",
              display: "none", // mobile তে hide
            }}
            className="hidden md:block"
          >
            ⚙️ Settings
          </Link>
          <DesktopNav userName={userName} userEmail={userEmail} />
        </div>

        {/* Mobile Drawer */}
        <MobileDrawer userName={userName} userEmail={userEmail} />
      </nav>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "32px",
          maxWidth: "1280px",
          margin: "0 auto",
          width: "100%",
          color: colors.text,
        }}
      >
        {children}
      </main>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "16px",
          fontSize: "12px",
          borderTop: `0.5px solid ${colors.border}`,
          color: colors.lightText,
          backgroundColor: colors.card,
        }}
      >
        © 2026 Excellence Academic & Admission Coaching
      </footer>
    </div>
  );
}
