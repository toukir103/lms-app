import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") redirect("/dashboard");

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
      payments: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          amount: true,
          transactionId: true,
          status: true,
          createdAt: true,
          course: {
            select: { title: true },
          },
        },
      },
      enrollments: {
        select: {
          id: true,
          createdAt: true,
          course: {
            select: { title: true },
          },
        },
      },
      progress: {
        select: {
          id: true,
          isCompleted: true,
          video: {
            select: { title: true },
          },
        },
      },
    },
  });

  if (!user) notFound();

  const totalPaid = user.payments
    .filter((p) => p.status === "APPROVED")
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: "#020B18" }}>
      <Link
        href="/admin/users"
        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6 text-sm"
      >
        ← ফিরে যান
      </Link>

      <div
        className="rounded-2xl border p-6 mb-6"
        style={{ borderColor: "#0066FF44", backgroundColor: "#010A18" }}
      >
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black"
            style={{ backgroundColor: "#0066FF22", color: "#00AAFF" }}
          >
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{user.name}</h1>
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{
                backgroundColor:
                  user.role === "ADMIN" ? "#FF660022" : "#0066FF22",
                color: user.role === "ADMIN" ? "#FF9900" : "#00AAFF",
                border: `1px solid ${user.role === "ADMIN" ? "#FF660044" : "#0066FF44"}`,
              }}
            >
              {user.role}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <InfoCard label="Email" value={user.email} />
          <InfoCard label="Phone" value={user.phone ?? "দেওয়া নেই"} />
          <InfoCard
            label="যোগ দিয়েছেন"
            value={new Date(user.createdAt).toLocaleDateString("bn-BD")}
          />
          <InfoCard
            label="মোট পেমেন্ট"
            value={`৳ ${totalPaid.toLocaleString("bn-BD")}`}
            highlight
          />
        </div>
      </div>

      <Section title="💳 Payment History">
        {user.payments.length === 0 ? (
          <Empty text="কোনো payment নেই" />
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr style={{ backgroundColor: "#020F22" }}>
                <th className="text-left px-4 py-3 text-blue-300">Course</th>
                <th className="text-left px-4 py-3 text-blue-300">Amount</th>
                <th className="text-left px-4 py-3 text-blue-300">
                  Transaction ID
                </th>
                <th className="text-left px-4 py-3 text-blue-300">Status</th>
                <th className="text-left px-4 py-3 text-blue-300">তারিখ</th>
              </tr>
            </thead>
            <tbody>
              {user.payments.map((p, i) => (
                <tr
                  key={p.id}
                  style={{
                    backgroundColor: i % 2 === 0 ? "#010A18" : "#020F22",
                    borderTop: "1px solid #0066FF22",
                  }}
                >
                  <td className="px-4 py-3 text-white">
                    {p.course?.title ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-green-400 font-bold">
                    ৳ {p.amount}
                  </td>
                  <td className="px-4 py-3 text-blue-200 font-mono text-xs">
                    {p.transactionId ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3 text-blue-300">
                    {new Date(p.createdAt).toLocaleDateString("bn-BD")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Section>

      <Section title="📚 Enrolled Courses">
        {user.enrollments.length === 0 ? (
          <Empty text="কোনো course-এ enrolled নেই" />
        ) : (
          <div className="grid gap-3">
            {user.enrollments.map((e) => (
              <div
                key={e.id}
                className="flex justify-between items-center px-4 py-3 rounded-xl"
                style={{
                  backgroundColor: "#020F22",
                  border: "1px solid #0066FF22",
                }}
              >
                <span className="text-white font-medium">
                  {e.course?.title}
                </span>
                <span className="text-blue-400 text-xs">
                  {new Date(e.createdAt).toLocaleDateString("bn-BD")}
                </span>
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section title="📈 Video Progress">
        {user.progress.length === 0 ? (
          <Empty text="কোনো video দেখেনি" />
        ) : (
          <div className="grid gap-2">
            {user.progress.map((pr) => (
              <div
                key={pr.id}
                className="flex justify-between items-center px-4 py-3 rounded-xl"
                style={{
                  backgroundColor: "#020F22",
                  border: "1px solid #0066FF22",
                }}
              >
                <span className="text-blue-200 text-sm">{pr.video?.title}</span>
                {pr.isCompleted ? (
                  <span className="text-green-400 text-xs font-bold">
                    ✅ সম্পন্ন
                  </span>
                ) : (
                  <span className="text-yellow-400 text-xs font-bold">
                    ⏳ চলছে
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}

function InfoCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ backgroundColor: "#020F22", border: "1px solid #0066FF22" }}
    >
      <p className="text-blue-400 text-xs mb-1">{label}</p>
      <p
        className="font-bold text-sm"
        style={{ color: highlight ? "#00FF88" : "white" }}
      >
        {value}
      </p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-2xl border overflow-hidden mb-6"
      style={{ borderColor: "#0066FF44" }}
    >
      <div
        className="px-6 py-4 font-bold text-white"
        style={{ backgroundColor: "#020F22" }}
      >
        {title}
      </div>
      <div style={{ backgroundColor: "#010A18" }}>{children}</div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="text-center py-10 text-blue-400">{text}</p>;
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { color: string; bg: string; label: string }> = {
    APPROVED: { color: "#00FF88", bg: "#00FF8822", label: "✅ Approved" },
    PENDING: { color: "#FFB800", bg: "#FFB80022", label: "⏳ Pending" },
    REJECTED: { color: "#FF4444", bg: "#FF444422", label: "❌ Rejected" },
  };
  const s = config[status] ?? { color: "#aaa", bg: "#aaa2", label: status };
  return (
    <span
      className="px-2 py-1 rounded-full text-xs font-bold"
      style={{ color: s.color, backgroundColor: s.bg }}
    >
      {s.label}
    </span>
  );
}
