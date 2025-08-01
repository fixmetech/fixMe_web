import React from 'react';
import { Calendar, Clock, DollarSign, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { useAppointments } from '../../../hooks/useServiceCenterApi';
import { isAppointmentToday } from '../../../utils/helpers';
import StatsCard from './StatsCard';
import DashboardCard from './DashboardCard';

const Dashboard = () => {
  const { appointments } = useAppointments();

  const todayAppointments = appointments.filter(apt => isAppointmentToday(apt.date));
  const pendingAppointments = appointments.filter(apt => apt.status === 'pending');
  const completedToday = todayAppointments.filter(apt => apt.status === 'completed');

  const stats = [
    {
      title: "Today's Appointments",
      value: todayAppointments.length.toString(),
      icon: Calendar,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'increase'
    },
    {
      title: 'Pending Approvals',
      value: pendingAppointments.length.toString(),
      icon: Clock,
      color: 'bg-yellow-500',
      change: '+3',
      changeType: 'increase'
    },
    {
      title: 'Weekly Revenue',
      value: '2,847',
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+8.2%',
      changeType: 'increase'
    },
    {
      title: 'Total Customers',
      value: '186',
      icon: Users,
      color: 'bg-purple-500',
      change: '+14',
      changeType: 'increase'
    }
  ];

  const upcomingAppointments = appointments
    .filter(apt => apt.status === 'confirmed')
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening at your service center today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard
          title="Today's Schedule"
          icon={Calendar}
          iconColor="text-blue-600"
        >
          <div className="space-y-3">
            {todayAppointments.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No appointments scheduled for today</p>
            ) : (
              todayAppointments.map(appointment => (
                <div key={appointment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{appointment.customerName}</p>
                    <p className="text-sm text-gray-600">{appointment.serviceName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{appointment.time}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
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
              <p className="text-gray-500 text-center py-4">No pending appointments</p>
            ) : (
              pendingAppointments.map(appointment => (
                <div key={appointment.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div>
                    <p className="font-medium text-gray-900">{appointment.customerName}</p>
                    <p className="text-sm text-gray-600">{appointment.serviceName}</p>
                    <p className="text-xs text-gray-500">{appointment.date} at {appointment.time}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors">
                      Accept
                    </button>
                    <button className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors">
                      Decline
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardCard
            title="Recent Activity"
            icon={TrendingUp}
            iconColor="text-green-600"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Oil change completed for Alice Johnson</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New appointment booked by Mike Chen</p>
                  <p className="text-xs text-gray-500">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Service pricing updated</p>
                  <p className="text-xs text-gray-500">6 hours ago</p>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>

        <DashboardCard
          title="Quick Stats"
          icon={TrendingUp}
          iconColor="text-blue-600"
        >
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Completion Rate</span>
              <span className="text-sm font-semibold text-green-600">94%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Customer Satisfaction</span>
              <span className="text-sm font-semibold text-blue-600">4.8/5</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '96%' }}></div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Monthly Growth</span>
              <span className="text-sm font-semibold text-purple-600">+12%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};

export default Dashboard;
