import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BarChart3,
  FileText,
  Settings,
  Activity,
  Calendar,
  Wrench,
  MapPin,
  Clock,
  User,
  X,
  Shield,
  UserCheck,
  AlertTriangle,
  Award,
} from "lucide-react";
import { logoutUser } from "../store/slices/authSlice";

const CommonSidebar = ({ isOpen, onClose, role }) => {
  const isAdmin = role === "admin";
  const isModerator = role === "moderator";

  const handleLogout = () => {
    logoutUser();
  };

  const menuItems = isAdmin
    ? [
        { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
        { icon: Users, label: "User Management", path: "/admin/users" },
        {
          icon: BarChart3,
          label: "System Analytics",
          path: "/admin/analytics",
        },
        { icon: FileText, label: "Reports", path: "/admin/reports" },
        { icon: Settings, label: "Settings", path: "/admin/settings" },
        { icon: Activity, label: "Activity Logs", path: "/admin/logs" },
      ]
    : isModerator
    ? [
        { icon: LayoutDashboard, label: "Dashboard", path: "/moderator" },
        {
          icon: UserCheck,
          label: "Registrations",
          path: "/moderator/registrations",
        },
        {
          icon: AlertTriangle,
          label: "Complaints",
          path: "/moderator/complaints",
        },
        { icon: Users, label: "Technicians", path: "/moderator/technicians" },
        { icon: FileText, label: "Reports", path: "/moderator/reports" },
        { icon: Settings, label: "Settings", path: "/moderator/settings" },
      ]
    : [
        { icon: LayoutDashboard, label: "Dashboard", path: "/service" },
        {
          icon: Calendar,
          label: "Appointments",
          path: "/service/appointments",
        },
        { icon: Clock, label: "Calendar", path: "/service/calendar" },
        { icon: Wrench, label: "Services", path: "/service/services" },
        { icon: User, label: "Customers", path: "/service/customers" },
        { icon: BarChart3, label: "Analytics", path: "/service/analytics" },
        { icon: MapPin, label: "Business Profile", path: "/service/profile" },
        { icon: Settings, label: "Settings", path: "/service/settings" },
      ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="bg-blue-600 text-white p-2 rounded-lg mr-3">
              <Shield className="h-6 w-6" />
            </div>
            <span className="font-bold text-xl text-gray-800 capitalize">
              {isAdmin ? "Admin" : isModerator ? "Moderator" : "Service"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8">
          <div className="px-4 space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={
                  item.path ===
                  (isAdmin ? "/admin" : isModerator ? "/moderator" : "/service")
                }
                className={({ isActive }) => `
                  flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${
                    isActive
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
                onClick={() => window.innerWidth < 1024 && onClose()}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* <div className="bg-red-50 border border-red-200 rounded-lg p-2 ">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 ml-6"
          >
            <LogOut className="h-4 w-4 mr-3" />
            Sign Out
          </button>
        </div> */}
      </div>
    </>
  );
};

export default CommonSidebar;
