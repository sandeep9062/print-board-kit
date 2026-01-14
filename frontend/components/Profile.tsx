import React, { useState } from "react";
import { User, Package, LogOut, Settings, ChevronDown, X } from "lucide-react";
import { useAuth } from "@/app/auth/auth-client";

import { useRouter } from "next/navigation";
const ProfileComponent = ({ user }: { user?: any }) => {
  const { signOut, updateUser, user: authUser } = useAuth();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: authUser?.name || "",
    email: authUser?.email || "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };




  const handleMyOrders = () => {
    router.push("/my-orders");
  };

  const handleSettings = () => {
    router.push("/settings");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await updateUser({
        name: formData.name,
      });
      // You might want to show a success toast here
    } catch (error) {
      console.error("Error updating profile:", error);
      // You might want to show an error toast here
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Use auth user data with fallback
  const userData = authUser ||
    user || {
      name: "Sandeep Saini",
      image: "/auth-bg.jpg", // Replace with user.image
    };

  return (
    <div className="relative inline-block text-left">
      {/* Profile Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
      >
        <img
          src={userData.image}
          alt="User Icon"
          className="w-10 h-10 rounded-full border-2 border-indigo-500 object-cover"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
            <p className="text-sm font-semibold text-gray-900">
              {userData.name}
            </p>
            <p className="text-[10px] font-semibold text-gray-900">
              {userData.email}
            </p>
            <p className="text-xs text-gray-500 truncate">Account Settings</p>
          </div>

          <div className="py-1">
            {/* My Orders */}
            <button 
            
                onClick={handleMyOrders}
            
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
              <Package size={18} />
              My Orders
            </button>

            {/* Edit Profile */}
            <button
              onClick={handleSettings}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
            >
              <Settings size={18} />
              Settings
            </button>
          </div>

          {/* Logout */}
          <div className="py-1 border-t border-gray-100">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileComponent;
