import React, { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Coins,
  Users,
  AlertCircle,
} from "lucide-react";
import { useAppointments } from "../../../hooks/useServiceCenterApi";
import StatsCard from "./StatsCard";
import DashboardCard from "./DashboardCard";
import { usePopup } from "../../CommonPopupProvider"; //import popup

const Dashboard = () => {
  const {
    todayAppointments,
    pendingAppointments,
    todayTotalCount,
    todayPendingCount,
    customerCount,
    fetchTotalRevenue,
    fetchAppointments,
    changeStatus,
    loading
  } = useAppointments();
  
  const { showSuccess, showError } = usePopup(); // use popup hooks

  const [total, setTotal] = useState(0);

  useEffect(() => {
    const loadRevenue = async () => {
      try {
        const totalRevenue = await fetchTotalRevenue();
        console.log("Total revenue:", totalRevenue);
        setTotal(totalRevenue); //  store in state
      } catch (error) {
        console.error("Error fetching total revenue:", error);
      }
    };
    loadRevenue();
    fetchAppointments();
  }, []);
  
  const handleStatusUpdate = async (apt, newStatus) => {
    try {
      const updatedAppointment = {
        status: newStatus,
        serviceid: apt.serviceid,
        customerid: apt.userid,
        appointmentid: apt.id,
        servicecenterid: apt.servicecenterid,
      };
      const result = await changeStatus(apt.id, updatedAppointment);
      if (result.success) {
        fetchAppointments(); // refresh appointments
        showSuccess(`Appointment ${newStatus}`); // show success popup
      } else {
        showError(result.error || "Failed to update appointment status"); // show error popup
      }
    } catch (error) {
      console.error("Error updating appointment status:", error);
      showError("Failed to update appointment status"); // show error popup
    }
  };

  const stats = [
    {
      title: "Today's Appointments",
      value: todayTotalCount,
      icon: Calendar,
      color: "bg-blue-500",
      change: "+12%",
      changeType: "increase",
    },
    {
      title: "Today's Pending",
      value: todayPendingCount,
      icon: Clock,
      color: "bg-yellow-500",
      change: "+3",
      changeType: "increase",
    },
    {
      title: "Total Revenue",
      value: total,
      icon: Coins,
      color: "bg-green-500",
      change: "+8.2%",
      changeType: "increase",
    },
    {
      title: "Total Customers",
      value: customerCount,
      icon: Users,
      color: "bg-purple-500",
      change: "+14",
      changeType: "increase",
    },
  ];

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Welcome back! Here's what's happening at your service center today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Today's Schedule & Pending Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard
          title="Today's Schedule"
          icon={Calendar}
          iconColor="text-blue-600"
        >
          <div className="space-y-3">
            {todayAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No appointments scheduled for today
              </p>
            ) : (
              todayAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {appointment.customerName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {appointment.serviceName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {appointment.time}
                    </p>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        appointment.status === "confirmed"
                          ? "bg-blue-100 text-blue-800"
                          : appointment.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : appointment.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>

        <DashboardCard
          title="Pending Actions"
          icon={AlertCircle}
          iconColor="text-yellow-600"
        >
          <div className="space-y-3">
            {pendingAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No pending appointments
              </p>
            ) : (
              pendingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {appointment.customerName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {appointment.serviceName}
                    </p>
                    <p className="text-[10px] font-medium">
                      {appointment.date
                        ? new Date(appointment.date).toLocaleString()
                        : "No date"}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors"
                      onClick={() => handleStatusUpdate(appointment, "Confirmed")}
                    >
                      Accept
                    </button>
                    <button
                      className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors"
                      onClick={() => handleStatusUpdate(appointment, "Rejected")}
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};

export default Dashboard;
