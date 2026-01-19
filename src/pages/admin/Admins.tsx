import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Box,
  Typography,
  Button,
  Paper,
  CircularProgress,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Link } from "react-router-dom";
import { isSuperAdmin } from "../../utils/Auth";

import AdminsSkeleton from "../../ui/loading/AdminsSkeleton";
import { toast } from "react-toastify";

interface Admin {
  id: string;
  username: string;
  phone?: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

const Admins: React.FC = () => {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [filteredAdmins, setFilteredAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);

  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editPassword, setEditPassword] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        // const userRole = localStorage.getItem("userRole");

        if (!token) {
          navigate("/login");
          return;
        }

        const isSuper = isSuperAdmin();

        setHasAccess(isSuper);
        setAuthLoading(false);

        if (isSuper) {
          fetchAdmins();
        }
      } catch (error) {
        console.error("Auth check error:", error);
        setAuthLoading(false);
        setHasAccess(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const openDetailsModal = (admin: Admin) => {
    setSelectedAdmin(admin);
    setIsDetailsModalOpen(true);
  };

  const openEditModal = (admin: Admin) => {
    setSelectedAdmin(admin);
    setEditUsername(admin.username);
    setEditPassword("");
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (admin: Admin) => {
    setSelectedAdmin(admin);
    setIsDeleteModalOpen(true);
  };

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const res = await api.get("/auth/admins");
      const items = res.data.data.items || res.data.data || [];
      setAdmins(items);
      setFilteredAdmins(items);
    } catch (err: any) {
      console.error("Adminlar yuklanmadi:", err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        navigate("/login");
      }

      setAdmins([]);
      setFilteredAdmins([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const filtered = admins.filter((admin) =>
        admin.username.toLowerCase().includes(q)
      );
      setFilteredAdmins(filtered);
    } else {
      setFilteredAdmins(admins);
    }
  }, [searchQuery, admins]);

  const handleAddAdmin = async () => {
    if (!newUsername.trim() || !newPassword.trim()) {
      toast.error("Barcha maydonlarni toldiring!");
      return;
    }

    try {
      await api.post("auth/admin/register", {
        username: newUsername.trim(),
        password: newPassword,
      });

      toast.success("Yangi admin qoshildi!");
      fetchAdmins();
      setIsAddModalOpen(false);
      setNewUsername("");
      setNewPassword("");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Admin qoshib bolmadi");
    }
  };

  const handleEditAdmin = async () => {
    if (!selectedAdmin || !editUsername.trim()) {
      toast.error("Maydonlarni toldiring!");
      return;
    }

    try {
      await api.patch(`auth/admins/${selectedAdmin.id}`, {
        username: editUsername.trim(),
        password: editPassword || undefined,
      });

      toast.success("Admin yangilandi!");
      fetchAdmins();
      setIsEditModalOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Yangilashda xato");
    }
  };

  const handleDeleteAdmin = async () => {
    if (!selectedAdmin) return;

    try {
      await api.delete(`/auth/admins/${selectedAdmin.id}`);
      toast.success("Admin ochirildi!");
      fetchAdmins();
      setIsDeleteModalOpen(false);
      setSelectedAdmin(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Ochirishda xato");
    }
  };

  if (authLoading) {
    return (
      <Container maxWidth="sm">
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "60vh",
          }}
        >
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ mt: 3 }}>
            Yuklanmoqda...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!hasAccess) {
    return (
      <Container maxWidth="sm">
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Paper
            elevation={6}
            sx={{
              padding: 6,
              borderRadius: 4,
              textAlign: "center",
              background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 80, color: "#d32f2f", mb: 3 }} />
            <Typography
              component="h1"
              variant="h4"
              gutterBottom
              fontWeight="bold"
            >
              Ruxsat etilmagan!
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              paragraph
              sx={{ mb: 4 }}
            >
              Bu sahifa faqat <strong>Superadmin</strong> uchun ochiq.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              Sizda ushbu bo'limni ko'rish huquqi yo'q.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="large"
              component={Link}
              to="/dashboard"
            >
              Dashboardga qaytish
            </Button>
          </Paper>
        </Box>
      </Container>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Admins</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition flex items-center"
        >
          + Add Admin
        </button>
      </div>

      <input
        type="text"
        placeholder="Username, telefon yoki role bo'yicha qidiruv..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="text-sm text-gray-600">
        Sort by: <span className="font-medium">Username ↑</span> · Created Date
        ↓
      </div>

      {loading ? (
        <AdminsSkeleton />
      ) : (
        <div className="space-y-4">
          {filteredAdmins.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Adminlar topilmadi
            </div>
          ) : (
            filteredAdmins.map((admin) => (
              <div
                key={admin.id}
                className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between hover:shadow-md transition"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {admin.username[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-gray-800">
                      {admin.username}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center space-x-2">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                        {admin.role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => openDetailsModal(admin)}
                    className="text-gray-600 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    More
                  </button>
                  <button
                    onClick={() => openEditModal(admin)}
                    className="text-gray-700 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(admin)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Add New Admin</h2>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Username"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end space-x-4 mt-8">
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAdmin}
                className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-black"
              >
                Add Admin
              </button>
            </div>
          </div>
        </div>
      )}

      {isDetailsModalOpen && selectedAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Details</h2>
              <button
                onClick={() => setIsDetailsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-5 text-gray-700">
              <div className="flex items-center justify-between py-3 border-b">
                <span className="font-medium">👤 ID</span>
                <span className="text-blue-600 truncate text-sm">
                  {selectedAdmin.id}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b">
                <span className="font-medium">👤 Username</span>
                <span>{selectedAdmin.username}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b">
                <span className="font-medium">🔖 Role</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {selectedAdmin.role}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b">
                <span className="font-medium">📅 Created At</span>
                <span className="text-sm">
                  {new Date(selectedAdmin.createdAt).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-medium">🕐 Updated At</span>
                <span className="text-sm">
                  {new Date(selectedAdmin.updatedAt).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {isEditModalOpen && selectedAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Update Admin</h2>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                value={editUsername}
                onChange={(e) => setEditUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Yangi parol (ixtiyoriy)"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex justify-end space-x-4 mt-8">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleEditAdmin}
                className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteModalOpen && selectedAdmin && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl text-center">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">
                O'chirishni tasdiqlang
              </h2>
              <p className="text-gray-600">
                "{selectedAdmin.username}" ni o'chirishga ishonchingiz komilmi?
              </p>
            </div>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleDeleteAdmin}
                className="px-8 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Ha, o'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admins;
