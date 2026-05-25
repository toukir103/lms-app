import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return <Result success={false} message="Invalid verification link." />;
  }

  const user = await prisma.user.findUnique({
    where: { verificationToken: token },
  });

  // Token নেই বা expired
  if (!user || !user.tokenExpiry || user.tokenExpiry < new Date()) {
    return <Result success={false} message="Link টি expired বা invalid।" />;
  }

  // ✅ Verify করো
  await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerified: true,
      verificationToken: null,
      tokenExpiry: null,
    },
  });

  return <Result success={true} message="Email successfully verified!" />;
}

function Result({ success, message }: { success: boolean; message: string }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F4F8FF",
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          padding: "48px 40px",
          textAlign: "center",
          maxWidth: "420px",
          width: "100%",
          border: success ? "0.5px solid #B7D4FF" : "0.5px solid #FFAAAA",
        }}
      >
        <div style={{ fontSize: "56px", marginBottom: "16px" }}>
          {success ? "🎉" : "❌"}
        </div>
        <h1
          style={{
            fontSize: "22px",
            fontWeight: 700,
            color: success ? "#0047FF" : "#CC0000",
            marginBottom: "12px",
          }}
        >
          {success ? "Verification সফল!" : "Verification ব্যর্থ!"}
        </h1>
        <p style={{ color: "#64748B", fontSize: "14px", marginBottom: "28px" }}>
          {message}
        </p>
        <Link
          href="/login"
          style={{
            display: "inline-block",
            padding: "12px 32px",
            background: "linear-gradient(135deg, #0047FF, #00AEEF)",
            color: "#fff",
            borderRadius: "8px",
            fontWeight: 700,
            textDecoration: "none",
            fontSize: "14px",
          }}
        >
          {success ? "Login করুন →" : "আবার চেষ্টা করুন →"}
        </Link>
      </div>
    </div>
  );
}