import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminUsersPage() {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") redirect("/dashboard");

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      phone: true,
      _count: {
        select: {
          payments: true,
          enrollments: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: "#020B18" }}>
      <h1 className="text-3xl font-black mb-2" style={{ color: "#00AAFF" }}>
        Users
      </h1>
      <p className="text-blue-400 mb-8 text-sm">
        মোট {users.length} জন registered
      </p>

      <div
        className="rounded-2xl border overflow-hidden"
        style={{ borderColor: "#0066FF44" }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: "#020F22" }}>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Name
              </th>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Email
              </th>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Phone
              </th>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Role
              </th>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Payments
              </th>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Joined
              </th>
              <th className="text-left px-6 py-4 text-blue-300 font-semibold">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr
                key={user.id}
                style={{
                  backgroundColor: i % 2 === 0 ? "#010A18" : "#020F22",
                  borderTop: "1px solid #0066FF22",
                }}
              >
                <td className="px-6 py-4 text-white font-medium">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-blue-200">{user.email}</td>
                <td className="px-6 py-4 text-blue-300">{user.phone ?? "—"}</td>
                <td className="px-6 py-4">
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
                </td>
                <td className="px-6 py-4 text-green-400 font-semibold">
                  {user._count.payments} টি
                </td>
                <td className="px-6 py-4 text-blue-300">
                  {new Date(user.createdAt).toLocaleDateString("bn-BD")}
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/admin/users/${user.id}`}
                    className="px-4 py-2 rounded-lg text-xs font-bold transition-all hover:opacity-80"
                    style={{
                      backgroundColor: "#0066FF22",
                      color: "#00AAFF",
                      border: "1px solid #0066FF44",
                    }}
                  >
                    বিস্তারিত →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <div className="text-center py-16 text-blue-400">
            এখনো কোনো user নেই
          </div>
        )}
      </div>
    </div>
  );
}
