import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import { toast } from "react-toastify";

interface Teacher {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  specification: string | null;
  level: string | null;
  hourPrice: number;
  description: string | null;
  portfolioLink: string | null;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

const Teachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "deactivated"
  >("all");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [languageFilter, setLanguageFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteReason, setDeleteReason] = useState("");

  const [createFullName, setCreateFullName] = useState("");
  const [createEmail, setCreateEmail] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [createPhone, setCreatePhone] = useState("");
  const [createSpecification, setCreateSpecification] = useState("");
  const [createLevel, setCreateLevel] = useState("");
  const [createHourPrice, setCreateHourPrice] = useState("");
  const [createDescription, setCreateDescription] = useState("");
  const [createPortfolioLink, setCreatePortfolioLink] = useState("");

  const [editFullName, setEditFullName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editSpecification, setEditSpecification] = useState("");
  const [editLevel, setEditLevel] = useState("");
  const [editHourPrice, setEditHourPrice] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPortfolioLink, setEditPortfolioLink] = useState("");

  const uniqueLevels = Array.from(
    new Set(teachers.map((t) => t.level).filter(Boolean))
  ) as string[];
  const uniqueLanguages = Array.from(
    new Set(teachers.map((t) => t.specification).filter(Boolean))
  ) as string[];

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/teacher");
      const items = response.data.data.items || [];
      setTeachers(items);
      setFilteredTeachers(items);
    } catch (err: any) {
      setError(err.response?.data?.message || "O'qituvchilarni yuklashda xato");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  useEffect(() => {
    let filtered = teachers.filter((t) => !t.isDeleted);

    if (statusFilter === "active")
      filtered = filtered.filter((t) => t.isActive);
    if (statusFilter === "deactivated")
      filtered = filtered.filter((t) => !t.isActive);
    if (levelFilter !== "all")
      filtered = filtered.filter((t) => t.level === levelFilter);
    if (languageFilter !== "all")
      filtered = filtered.filter((t) => t.specification === languageFilter);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.fullName.toLowerCase().includes(query) ||
          t.email.toLowerCase().includes(query) ||
          (t.description && t.description.toLowerCase().includes(query))
      );
    }

    setFilteredTeachers(filtered);
  }, [statusFilter, levelFilter, languageFilter, searchQuery, teachers]);

  const handleToggleActive = async (teacher: Teacher) => {
    try {
      await api.put(`/teacher/${teacher.id}`, { isActive: !teacher.isActive });
      fetchTeachers();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Status o'zgartirishda xato");
    }
  };

  const openEdit = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setEditFullName(teacher.fullName);
    setEditPhone(teacher.phoneNumber || "");
    setEditSpecification(teacher.specification || "");
    setEditLevel(teacher.level || "");
    setEditHourPrice(teacher.hourPrice.toString());
    setEditDescription(teacher.description || "");
    setEditPortfolioLink(teacher.portfolioLink || "");
    setIsEditOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedTeacher) return;

    try {
      await api.put(`/teacher/${selectedTeacher.id}`, {
        fullName: editFullName.trim() || undefined,
        phoneNumber: editPhone.trim() || undefined,
        specification: editSpecification.trim() || undefined,
        level: editLevel.trim() || undefined,
        hourPrice: editHourPrice ? Number(editHourPrice) : undefined,
        description: editDescription.trim() || undefined,
        portfolioLink: editPortfolioLink.trim() || undefined,
      });
      fetchTeachers();
      setIsEditOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Yangilashda xato");
    }
  };

  const handleDelete = async () => {
    if (!selectedTeacher || !deleteReason.trim()) {
      toast.success("O'chirish sababini kiriting!");
      return;
    }

    try {
      await api.delete(`/teacher/${selectedTeacher.id}`, {
        data: { reason: deleteReason },
      });
      fetchTeachers();
      setIsDeleteOpen(false);
      setDeleteReason("");
      setSelectedTeacher(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "O'chirishda xato");
    }
  };

  const handleCreateTeacher = async () => {
    if (!createFullName.trim()) {
      toast.error("To'liq ism kiritilmadi!");
      return;
    }
    if (!createEmail.trim()) {
      toast.error("Email kiritilmadi!");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(createEmail.trim())) {
      toast.error("Email noto'g'ri formatda! (masalan: user@example.com)");
      return;
    }
    if (!createPassword || createPassword.length < 6) {
      toast.error("Parol kamida 6 belgidan iborat bo'lishi kerak!");
      return;
    }

    try {
      await api.post("/teacher", {
        fullName: createFullName.trim(),
        email: createEmail.trim(),
        password: createPassword,
        phoneNumber: createPhone.trim() || undefined,
        specification: createSpecification.trim() || undefined,
        level: createLevel.trim() || undefined,
        hourPrice: createHourPrice ? Number(createHourPrice) : undefined,
        description: createDescription.trim() || undefined,
        portfolioLink: createPortfolioLink.trim() || undefined,
      });

      toast.success("Yangi o'qituvchi muvaffaqiyatli qo'shildi!");
      fetchTeachers();
      setIsCreateOpen(false);

      setCreateFullName("");
      setCreateEmail("");
      setCreatePassword("");
      setCreatePhone("");
      setCreateSpecification("");
      setCreateLevel("");
      setCreateHourPrice("");
      setCreateDescription("");
      setCreatePortfolioLink("");
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message || "Yangi o'qituvchi qo'shib bo'lmadi";
      toast.error(errorMessage);
      console.error(err);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Teachers
        </h1>
        <div className="flex gap-4">
          <button
            onClick={() => setIsCreateOpen(true)}
            className="bg-teal-500 hover:bg-teal-600 text-white font-medium px-6 py-3 rounded-lg transition flex items-center gap-2"
          >
            <span className="text-xl">+</span> Add Teacher
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
        >
          <option value="all">Status: All</option>
          <option value="active">Active</option>
          <option value="deactivated">Deactivated</option>
        </select>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
        >
          <option value="all">Level: All Levels</option>
          {uniqueLevels.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>

        <select
          value={languageFilter}
          onChange={(e) => setLanguageFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
        >
          <option value="all">Language: All Languages</option>
          {uniqueLanguages.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <input
        type="text"
        placeholder="Search by name, email or bio"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
      />

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-teal-500"></div>
          <p className="mt-4 text-gray-600">Yuklanmoqda...</p>
        </div>
      ) : filteredTeachers.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-lg">
            Hech qanday o'qituvchi topilmadi
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {teacher.fullName[0].toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {teacher.fullName}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${teacher.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}
                    >
                      {teacher.isActive ? "Active" : "Deactivated"}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 flex flex-wrap items-center gap-3 mt-2">
                    {teacher.specification && (
                      <span>📚 {teacher.specification}</span>
                    )}
                    {teacher.level && <span>🏆 {teacher.level}</span>}
                    <span>✉️ {teacher.email}</span>
                    {teacher.phoneNumber && (
                      <span>📞 {teacher.phoneNumber}</span>
                    )}
                    <span className="text-yellow-500">⭐ 0.0</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setSelectedTeacher(teacher);
                    setIsDetailsOpen(true);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  More
                </button>
                <button
                  onClick={() => handleToggleActive(teacher)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  {teacher.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                  onClick={() => openEdit(teacher)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    setSelectedTeacher(teacher);
                    setIsDeleteOpen(true);
                    setDeleteReason("");
                  }}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isDetailsOpen && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">{selectedTeacher.fullName}</h2>
              <button
                onClick={() => setIsDetailsOpen(false)}
                className="text-3xl text-gray-500"
              >
                &times;
              </button>
            </div>
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                {selectedTeacher.fullName[0].toUpperCase()}
              </div>
            </div>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Email</span>
                <span>{selectedTeacher.email}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Telefon</span>
                <span>{selectedTeacher.phoneNumber || "—"}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Fan/Til</span>
                <span>{selectedTeacher.specification || "—"}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Daraja</span>
                <span>{selectedTeacher.level || "—"}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Soatlik narx</span>
                <span>{selectedTeacher.hourPrice} so'm</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Tavsif</span>
                <span>{selectedTeacher.description || "—"}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Portfolio</span>
                <span className="text-blue-600 underline break-all">
                  {selectedTeacher.portfolioLink || "—"}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-medium">Status</span>
                <span
                  className={
                    selectedTeacher.isActive ? "text-green-600" : "text-red-600"
                  }
                >
                  {selectedTeacher.isActive ? "Faol" : "Faol emas"}
                </span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-medium">Yaratilgan</span>
                <span>{formatDate(selectedTeacher.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {isEditOpen && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">O'qituvchini tahrirlash</h2>
            <div className="space-y-4">
              <input
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
                placeholder="To'liq ism"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="Telefon"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editSpecification}
                onChange={(e) => setEditSpecification(e.target.value)}
                placeholder="Fan/Til (masalan: English)"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editLevel}
                onChange={(e) => setEditLevel(e.target.value)}
                placeholder="Daraja (B1, C1)"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                type="number"
                value={editHourPrice}
                onChange={(e) => setEditHourPrice(e.target.value)}
                placeholder="Soatlik narx"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Qisqacha tavsif"
                rows={3}
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editPortfolioLink}
                onChange={(e) => setEditPortfolioLink(e.target.value)}
                placeholder="Portfolio havolasi"
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setIsEditOpen(false)}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteOpen && selectedTeacher && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-4 text-center">
              O'chirishni tasdiqlang
            </h2>
            <p className="text-center text-gray-600 mb-6">
              "<strong>{selectedTeacher.fullName}</strong>" ni o'chirishga
              ishonchingiz komilmi?
            </p>
            <div className="mb-6">
              <label className="block text-left font-medium text-gray-700 mb-2">
                O'chirish sababi *
              </label>
              <textarea
                value={deleteReason}
                onChange={(e) => setDeleteReason(e.target.value)}
                placeholder="Sababni kiriting (majburiy)"
                rows={4}
                maxLength={500}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
              />
              <p className="text-right text-xs text-gray-500 mt-1">
                {deleteReason.length}/500
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  setIsDeleteOpen(false);
                  setDeleteReason("");
                }}
                className="px-8 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleDelete}
                className="px-8 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Ha, o'chirish
              </button>
            </div>
          </div>
        </div>
      )}

      {isCreateOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6">
              Yangi O'qituvchi Qo'shish
            </h2>
            <div className="space-y-4">
              <input
                value={createFullName}
                onChange={(e) => setCreateFullName(e.target.value)}
                placeholder="To'liq ism *"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                type="email"
                value={createEmail}
                onChange={(e) => setCreateEmail(e.target.value)}
                placeholder="Email *"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                type="password"
                value={createPassword}
                onChange={(e) => setCreatePassword(e.target.value)}
                placeholder="Parol *"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createPhone}
                onChange={(e) => setCreatePhone(e.target.value)}
                placeholder="Telefon"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createSpecification}
                onChange={(e) => setCreateSpecification(e.target.value)}
                placeholder="Fan/Til (masalan: English)"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createLevel}
                onChange={(e) => setCreateLevel(e.target.value)}
                placeholder="Daraja (B1, C1)"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                type="number"
                value={createHourPrice}
                onChange={(e) => setCreateHourPrice(e.target.value)}
                placeholder="Soatlik narx (so'm)"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <textarea
                value={createDescription}
                onChange={(e) => setCreateDescription(e.target.value)}
                placeholder="Qisqacha tavsif"
                rows={3}
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createPortfolioLink}
                onChange={(e) => setCreatePortfolioLink(e.target.value)}
                placeholder="Portfolio havolasi"
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setIsCreateOpen(false)}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleCreateTeacher}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
              >
                Qo'shish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teachers;
