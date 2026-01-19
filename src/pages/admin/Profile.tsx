import React, { useEffect, useState } from "react";
import ProfileSkeleton from "../../ui/loading/ProfiileSkeleton";
import { toast } from "react-toastify";
import { getCurrentUser } from "../../utils/Auth";

const Profile: React.FC = () => {
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  const [username, setUsername] = useState("superadmin");
  const [phone, setPhone] = useState("+998991234568");
  const [memberSince] = useState("18 Dekabr 2025, 16:26");
  const [lastUpdated, setLastUpdated] = useState("05 Yanvar 2026, 17:23");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const user = getCurrentUser();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        await new Promise((r) => setTimeout(r, 1200));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSaveProfile = () => {
    setLastUpdated("Hozir yangilandi");
    setIsEditing(false);
  };

  const handleChangePassword = () => {
    if (newPassword === confirmPassword && newPassword.trim()) {
      setIsChangePasswordOpen(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Parol muvaffaqiyatli o'zgartirildi!");
    }
  };

  if (loading) return <ProfileSkeleton />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setIsEditing(true)}
            className="border border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 flex items-center"
            disabled={isEditing}
          >
            ✏️ Edit Profile
          </button>
          <button
            onClick={() => setIsChangePasswordOpen(true)}
            className="border border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 flex items-center"
          >
            🔑 Change Password
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          👤 Profile Information
        </h2>

        <div className="space-y-8">
          <div>
            <label className="text-gray-600 flex items-center mb-2">
              👤 Username
            </label>
            {isEditing ? (
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <input
                type="text"
                value={username}
                readOnly
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
              />
            )}
          </div>

          <div>
            <label className="text-gray-600 flex items-center mb-2">
              📞 Phone
            </label>
            {isEditing ? (
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            ) : (
              <input
                type="text"
                value={phone}
                readOnly
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
              />
            )}
          </div>

          <div>
            <label className="text-gray-600 flex items-center mb-2">
              🔖 Role
            </label>
            <div className="inline-block bg-red-100 text-red-700 px-6 py-2 rounded-full font-medium">
              {user?.role === "superadmin"
                ? "Superadmin"
                : user?.role === "admin"
                  ? "Admin"
                  : "teacher"}
            </div>
          </div>

          <div>
            <label className="text-gray-600 flex items-center mb-2">
              📅 Member Since
            </label>
            <input
              type="text"
              value={memberSince}
              readOnly
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>

          <div>
            <label className="text-gray-600 flex items-center mb-2">
              🕐 Last Updated
            </label>
            <input
              type="text"
              value={lastUpdated}
              readOnly
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-4 mt-10">
            <button
              onClick={() => {
                setIsEditing(false);
                setUsername("superadmin");
                setPhone("+998991234568");
              }}
              className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center"
            >
              ❌ Cancel
            </button>
            <button
              onClick={handleSaveProfile}
              className="px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 flex items-center"
            >
              💾 Save Changes
            </button>
          </div>
        )}
      </div>

      {isChangePasswordOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold flex items-center">
                🔑 Change Password
              </h2>
              <button
                onClick={() => setIsChangePasswordOpen(false)}
                className="text-2xl text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">New Password</label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8">
              <button
                onClick={() => setIsChangePasswordOpen(false)}
                className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center"
              >
                ❌ Cancel
              </button>
              <button
                onClick={handleChangePassword}
                disabled={
                  newPassword !== confirmPassword || !newPassword.trim()
                }
                className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                🔐 Change Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
