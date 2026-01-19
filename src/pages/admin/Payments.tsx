import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import PaymentsSkeleton from "../../ui/loading/PaymentsSkeleton";

interface Payment {
  id: string;
  createdAt: string;
  student: {
    id: string;
    firstName: string;
    lastName: string;
  };
  teacher: {
    id: string;
    fullName: string;
  };
  amount: number;
  status: "Paid" | "Pending" | "Cancelled" | "Failed";
  provider: string;
}

const Payments: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [filteredPayments, setFilteredPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "Paid" | "Pending" | "Cancelled" | "Failed"
  >("all");
  const [providerFilter, setProviderFilter] = useState<
    "all" | "Click" | "Payme" | "Uzcard"
  >("all");

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/payment");
      const items = response.data.data?.items || response.data.data || [];
      setPayments(items);
      setFilteredPayments(items);
    } catch (err: any) {
      setError(err.response?.data?.message || "To'lovlarni yuklashda xato");
      setPayments([]);
      setFilteredPayments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  useEffect(() => {
    let filtered = payments;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          `${p.student.firstName} ${p.student.lastName}`
            .toLowerCase()
            .includes(q) ||
          p.teacher.fullName.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((p) => p.status === statusFilter);
    }

    if (providerFilter !== "all") {
      filtered = filtered.filter((p) => p.provider === providerFilter);
    }

    setFilteredPayments(filtered);
  }, [searchQuery, statusFilter, providerFilter, payments]);

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = payments
    .filter((p) => p.status === "Pending")
    .reduce((sum, p) => sum + p.amount, 0);
  const cancelledPayments = payments
    .filter((p) => p.status === "Cancelled")
    .reduce((sum, p) => sum + p.amount, 0);
  const paidCount = payments.filter((p) => p.status === "Paid").length;
  const totalCount = payments.length;
  const successRate =
    totalCount > 0 ? Math.round((paidCount / totalCount) * 100) : 0;

  const uniqueProviders = Array.from(new Set(payments.map((p) => p.provider)));

  const formatAmount = (amount: number) =>
    amount.toLocaleString("uz-UZ") + " so'm";

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Payments</h1>
          <p className="text-gray-600">
            Manage and monitor all payment transactions
          </p>
        </div>
        <button className="border border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 flex items-center gap-2">
          📄 Export
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Total Revenue</h3>
          <p className="text-4xl font-bold text-gray-800 mt-4">
            {formatAmount(totalRevenue)}
          </p>
          <p className="text-sm text-gray-500">{paidCount} paid transactions</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Pending Payments</h3>
          <p className="text-4xl font-bold text-orange-600 mt-4">
            {formatAmount(pendingPayments)}
          </p>
          <p className="text-sm text-gray-500">
            {payments.filter((p) => p.status === "Pending").length} pending
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Success Rate</h3>
          <p className="text-4xl font-bold text-green-600 mt-4">
            {successRate}%
          </p>
          <p className="text-sm text-gray-500">
            {paidCount} of {totalCount}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Canceled</h3>
          <p className="text-4xl font-bold text-red-600 mt-4">
            {formatAmount(cancelledPayments)}
          </p>
          <p className="text-sm text-gray-500">
            {payments.filter((p) => p.status === "Cancelled").length} canceled
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">🔽 Filters</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by student, teacher, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-3 border border-gray-300 rounded-lg"
          >
            <option value="all">All States</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Failed">Failed</option>
          </select>
          <select
            value={providerFilter}
            onChange={(e) => setProviderFilter(e.target.value as any)}
            className="px-4 py-3 border border-gray-300 rounded-lg"
          >
            <option value="all">All Providers</option>
            {uniqueProviders.map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("all");
              setProviderFilter("all");
            }}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Reset Filters
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-800">Transactions</h3>
          <span className="text-gray-500">
            {filteredPayments.length} total transactions
          </span>
        </div>

        {loading ? (
          // <div className="text-center py-12">
          //   <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
          // </div>
          <PaymentsSkeleton />
        ) : filteredPayments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No transactions found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-gray-600 border-b">
                <tr>
                  <th className="py-3">Date ↓</th>
                  <th className="py-3">Student</th>
                  <th className="py-3">Teacher</th>
                  <th className="py-3">Amount ↑</th>
                  <th className="py-3">Status ↑</th>
                  <th className="py-3">Provider</th>
                  <th className="py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">{formatDate(payment.createdAt)}</td>
                    <td className="py-4">
                      {payment.student.firstName} {payment.student.lastName}
                    </td>
                    <td className="py-4">{payment.teacher.fullName}</td>
                    <td className="py-4">{formatAmount(payment.amount)}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          payment.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : payment.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : payment.status === "Cancelled"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {payment.status}
                      </span>
                    </td>
                    <td className="py-4">{payment.provider || "—"}</td>
                    <td className="py-4">
                      <button className="text-blue-600 hover:underline mr-3">
                        View
                      </button>
                      {payment.status === "Pending" && (
                        <button className="text-green-600 hover:underline">
                          Mark Paid
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
          <span>
            Showing 1 to {filteredPayments.length} of {filteredPayments.length}{" "}
            results
          </span>
          <select className="border rounded-lg px-4 py-2">
            <option>20 per page</option>
            <option>50 per page</option>
            <option>100 per page</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Payments;
