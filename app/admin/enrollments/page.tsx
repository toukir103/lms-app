import { prisma } from "@/lib/prisma";
import { updateStatus } from "./actions";

export default async function EnrollmentsPage() {
  const requests = await prisma.enrollmentRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  const statusColor: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-800",
    APPROVED: "bg-green-100 text-green-800",
    REJECTED: "bg-red-100 text-red-800",
  };

  const statusLabel: Record<string, string> = {
    PENDING: "অপেক্ষমান",
    APPROVED: "অনুমোদিত",
    REJECTED: "বাতিল",
  };

  const total = requests.length;
  const pending = requests.filter((r) => r.status === "PENDING").length;
  const approved = requests.filter((r) => r.status === "APPROVED").length;
  const rejected = requests.filter((r) => r.status === "REJECTED").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-black text-[#021B44]">
        ভর্তির আবেদনসমূহ
      </h1>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          {
            label: "মোট আবেদন",
            value: total,
            color: "bg-blue-50 text-blue-700",
          },
          {
            label: "অপেক্ষমান",
            value: pending,
            color: "bg-yellow-50 text-yellow-700",
          },
          {
            label: "অনুমোদিত",
            value: approved,
            color: "bg-green-50 text-green-700",
          },
          { label: "বাতিল", value: rejected, color: "bg-red-50 text-red-700" },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-xl p-4 text-center ${s.color}`}
          >
            <p className="text-2xl font-black">{s.value}</p>
            <p className="text-sm font-semibold">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#B7D4FF] bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#EEF5FF] bg-[#F0F6FF]">
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                নাম
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                Gmail
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                ফোন
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                কোর্স
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                পেমেন্ট
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                Trx ID
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                তারিখ
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                স্ট্যাটাস
              </th>
              <th className="px-4 py-3 text-left font-bold text-[#021B44]">
                অ্যাকশন
              </th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr
                key={r.id}
                className="border-b border-[#EEF5FF] hover:bg-[#F8FBFF]"
              >
                <td className="px-4 py-3 font-semibold text-[#021B44]">
                  {r.name}
                </td>
                <td className="px-4 py-3 text-[#64748B]">{r.email}</td>
                <td className="px-4 py-3 text-[#64748B]">{r.phone}</td>
                <td className="px-4 py-3 text-[#64748B]">{r.courseName}</td>
                <td className="px-4 py-3 text-[#64748B]">{r.paymentMethod}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#64748B]">
                  {r.transactionId}
                </td>
                <td className="px-4 py-3 text-xs text-[#64748B]">
                  {new Date(r.createdAt).toLocaleDateString("bn-BD")}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold ${statusColor[r.status]}`}
                  >
                    {statusLabel[r.status]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <form action={updateStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={r.id} />
                    {r.status !== "APPROVED" && (
                      <button
                        name="status"
                        value="APPROVED"
                        className="rounded-lg bg-green-500 px-3 py-1 text-xs font-bold text-white hover:bg-green-600"
                      >
                        অনুমোদন
                      </button>
                    )}
                    {r.status !== "REJECTED" && (
                      <button
                        name="status"
                        value="REJECTED"
                        className="rounded-lg bg-red-500 px-3 py-1 text-xs font-bold text-white hover:bg-red-600"
                      >
                        বাতিল
                      </button>
                    )}
                    {r.status !== "PENDING" && (
                      <button
                        name="status"
                        value="PENDING"
                        className="rounded-lg bg-yellow-400 px-3 py-1 text-xs font-bold text-white hover:bg-yellow-500"
                      >
                        পেন্ডিং
                      </button>
                    )}
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {requests.length === 0 && (
          <div className="py-16 text-center text-[#64748B]">
            কোনো আবেদন পাওয়া যায়নি।
          </div>
        )}
      </div>
    </div>
  );
}
