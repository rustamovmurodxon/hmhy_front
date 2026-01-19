import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import { toast } from "react-toastify";

interface TeacherEarning {
  id: string;
  fullName: string;
  email: string;
  cardNumber: string | null;
  pending: number;
  paid: number;
  cancelled: number;
}

const Earnings: React.FC = () => {
  const [teachers, setTeachers] = useState<TeacherEarning[]>([]);
  const [filteredTeachers, setFilteredTeachers] = useState<TeacherEarning[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");

  const [isPayOpen, setIsPayOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherEarning | null>(
    null
  );
  const [payAmount, setPayAmount] = useState("");

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/teacher");
      const items = res.data.data.items || [];

      const withEarnings = items.map((t: any) => ({
        id: t.id,
        fullName: t.fullName,
        email: t.email,
        cardNumber: t.cardNumber || null,
        pending: Math.floor(Math.random() * 50000),
        paid: Math.floor(Math.random() * 50000),
        cancelled: Math.floor(Math.random() * 100000),
      }));

      setTeachers(withEarnings);
      setFilteredTeachers(withEarnings);
    } catch (err) {
      console.error(err);
      setTeachers([]);
      setFilteredTeachers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const filtered = teachers.filter(
        (t) =>
          t.fullName.toLowerCase().includes(q) ||
          t.email.toLowerCase().includes(q)
      );
      setFilteredTeachers(filtered);
    } else {
      setFilteredTeachers(teachers);
    }
  }, [searchQuery, teachers]);

  const totalPending = teachers.reduce((sum, t) => sum + t.pending, 0);
  const totalPaid = teachers.reduce((sum, t) => sum + t.paid, 0);
  const totalCancelled = teachers.reduce((sum, t) => sum + t.cancelled, 0);

  const formatAmount = (amount: number) =>
    amount.toLocaleString("uz-UZ") + " so'm";

  const openPay = (teacher: TeacherEarning) => {
    if (teacher.pending <= 0) {
      toast.error("Bu ustozning to'lanmagan summasi yo'q!");
      return;
    }
    setSelectedTeacher(teacher);
    setPayAmount("");
    setIsPayOpen(true);
  };

  const handlePay = () => {
    const amount = Number(payAmount);
    if (!amount || amount <= 0 || amount > (selectedTeacher?.pending || 0)) {
      toast.error("To'g'ri summa kiriting!");
      return;
    }

    setTeachers(
      teachers.map((t) =>
        t.id === selectedTeacher?.id
          ? { ...t, paid: t.paid + amount, pending: t.pending - amount }
          : t
      )
    );

    toast.success(`${amount.toLocaleString()} so'm to'landi!`);
    setIsPayOpen(false);
    setPayAmount("");
    setSelectedTeacher(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Ustoz To'lovlari</h1>
        <p className="text-gray-600">
          Ustozlarga to'lov qilish va to'lovlar tarixini ko'rish
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Jami to'lanmagan</h3>
          <p className="text-4xl font-bold text-orange-600 mt-4">
            {formatAmount(totalPending)}
          </p>
          <p className="text-sm text-gray-500">{teachers.length} ta ustoz</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Jami to'langan</h3>
          <p className="text-4xl font-bold text-green-600 mt-4">
            {formatAmount(totalPaid)}
          </p>
          <p className="text-sm text-gray-500">Oldingi to'lovlar</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-gray-600 text-lg">Bekor qilingan</h3>
          <p className="text-4xl font-bold text-red-600 mt-4">
            {formatAmount(totalCancelled)}
          </p>
          <p className="text-sm text-gray-500">Bekor qilingan darslar</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Ustozlar ro'yxati
          </h3>
          <p className="text-gray-600">
            {filteredTeachers.length} ta ustoz · Ustozni tanlang va to'lov
            sahifasiga o'ting
          </p>
        </div>

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Ustoz nomini qidiring..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select className="px-4 py-3 border border-gray-300 rounded-lg">
            <option>Barchasi</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">Yuklanmoqda...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-gray-600 border-b">
                <tr>
                  <th className="py-4">Ustoz</th>
                  <th className="py-4">Karta raqami</th>
                  <th className="py-4">To'lanmagan</th>
                  <th className="py-4">To'langan</th>
                  <th className="py-4">Bekor qilingan</th>
                  <th className="py-4">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-gray-50">
                    <td className="py-4 flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {teacher.fullName[0].toUpperCase()}
                      </div>
                      <div>
                        <div className="font-medium">{teacher.fullName}</div>
                        <div className="text-sm text-gray-500">
                          {teacher.email}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-gray-600">
                      {teacher.cardNumber || "Kiritilmagan"}
                    </td>
                    <td className="py-4 text-orange-600 font-medium">
                      {formatAmount(teacher.pending)}
                    </td>
                    <td className="py-4 text-green-600 font-medium">
                      {formatAmount(teacher.paid)}
                    </td>
                    <td className="py-4 text-red-600 font-medium">
                      {formatAmount(teacher.cancelled)}
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => openPay(teacher)}
                        disabled={teacher.pending <= 0}
                        className={`px-6 py-2 rounded-lg font-medium flex items-center transition ${
                          teacher.pending > 0
                            ? "bg-gray-800 text-white hover:bg-gray-700"
                            : "bg-gray-300 text-gray-600 cursor-not-allowed"
                        }`}
                      >
                        💳 To'lov qilish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isPayOpen && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">To'lov qilish</h2>
            <p className="text-gray-700 mb-4">
              <strong>{selectedTeacher.fullName}</strong> ga to'lov
            </p>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Jami to'lanmagan</p>
                <p className="text-2xl font-bold text-orange-600">
                  {formatAmount(selectedTeacher.pending)}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To'lov summasi
                </label>
                <input
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder="Masalan: 2000000"
                  max={selectedTeacher.pending}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setIsPayOpen(false)}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handlePay}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
              >
                To'lash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Earnings;
