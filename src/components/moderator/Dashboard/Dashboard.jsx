import React from 'react';
import { 
  UserCheck, 
  AlertTriangle, 
  Clock, 
  CheckCircle,
  Users,
  FileText,
  TrendingUp,
  Calendar
} from 'lucide-react';
import StatsCard from './StatsCard';
import DashboardCard from './DashboardCard';

const Dashboard = () => {
  const stats = [
    {
      title: "Pending Registrations",
      value: "12",
      icon: UserCheck,
      color: 'bg-orange-500',
      change: '+3',
      changeType: 'increase',
      urgent: true
    },
    {
      title: 'Active Complaints',
      value: '8',
      icon: AlertTriangle,
      color: 'bg-red-500',
      change: '+2',
      changeType: 'increase',
      urgent: true
    },
    {
      title: 'On Probation',
      value: '15',
      icon: Clock,
      color: 'bg-yellow-500',
      change: '-1',
      changeType: 'decrease'
    },
    {
      title: 'Verified Technicians',
      value: '247',
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '+18',
      changeType: 'increase'
    }
  ];

  const pendingRegistrations = [
    {
      id: 1,
      name: 'Kasun Silva',
      profession: 'Electrician',
      submittedAt: '2 hours ago',
      type: 'Professional',
      documents: ['NIC', 'Certificate', 'Photo'],
      priority: 'high'
    },
    {
      id: 2,
      name: 'Nimal Perera',
      profession: 'Plumber',
      submittedAt: '4 hours ago',
      type: 'Experience',
      documents: ['NIC', 'Work Photos', 'References'],
      priority: 'medium'
    },
    {
      id: 3,
      name: 'Shamin Fernando',
      profession: 'Mechanic',
      submittedAt: '6 hours ago',
      type: 'Professional',
      documents: ['NIC', 'License', 'Photo'],
      priority: 'high'
    }
  ];

  const recentComplaints = [
    {
      id: 1,
      customer: 'Thimira Jayasinghe',
      technician: 'Tharaka Dilan',
      issue: 'Poor service quality',
      severity: 'high',
      submittedAt: '1 hour ago',
      status: 'investigating'
    },
    {
      id: 2,
      customer: 'Nalin De Silva',
      technician: 'Aruni Perera',
      issue: 'Late arrival',
      severity: 'medium',
      submittedAt: '3 hours ago',
      status: 'pending'
    }
  ];

  const probationTechnicians = [
    {
      id: 1,
      name: 'Kamindu Mendis',
      profession: 'Electrician',
      jobsCompleted: 2,
      jobsRemaining: 1,
      rating: 4.5,
      daysLeft: 15
    },
    {
      id: 2,
      name: 'Anushka Perera',
      profession: 'Plumber',
      jobsCompleted: 1,
      jobsRemaining: 2,
      rating: 4.8,
      daysLeft: 22
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Moderator Dashboard</h1>
        <p className="text-gray-600">Monitor technician registrations, complaints, and platform quality</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Registrations */}
        <DashboardCard
          title="Pending Registrations"
          icon={UserCheck}
          iconColor="text-orange-600"
          action="View All"
          actionHref="/moderator/registrations"
        >
          <div className="space-y-3">
            {pendingRegistrations.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No pending registrations</p>
            ) : (
              pendingRegistrations.map(registration => (
                <div key={registration.id} className={`p-4 border-l-4 rounded-lg ${getPriorityColor(registration.priority)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{registration.name}</h4>
                    <span className="text-xs text-gray-500">{registration.submittedAt}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{registration.profession}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {registration.documents.map((doc, idx) => (
                        <span key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {doc}
                        </span>
                      ))}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      registration.type === 'Professional' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {registration.type}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>

        {/* Recent Complaints */}
        <DashboardCard
          title="Recent Complaints"
          icon={AlertTriangle}
          iconColor="text-red-600"
          action="View All"
          actionHref="/moderator/complaints"
        >
          <div className="space-y-3">
            {recentComplaints.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No recent complaints</p>
            ) : (
              recentComplaints.map(complaint => (
                <div key={complaint.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{complaint.customer}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${getSeverityColor(complaint.severity)}`}>
                      {complaint.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">vs {complaint.technician}</p>
                  <p className="text-sm text-gray-800 mb-2">{complaint.issue}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{complaint.submittedAt}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      complaint.status === 'investigating' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </DashboardCard>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Probation Status */}
        <div className="lg:col-span-2">
          <DashboardCard
            title="Technicians on Probation"
            icon={Clock}
            iconColor="text-yellow-600"
            action="Manage"
            actionHref="/moderator/technicians"
          >
            <div className="space-y-4">
              {probationTechnicians.map(tech => (
                <div key={tech.id} className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{tech.name}</h4>
                      <p className="text-sm text-gray-600">{tech.profession}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">⭐ {tech.rating}</p>
                      <p className="text-xs text-gray-500">{tech.daysLeft} days left</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Jobs: {tech.jobsCompleted}/3 completed
                    </span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-yellow-500 h-2 rounded-full" 
                        style={{ width: `${(tech.jobsCompleted / 3) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Quick Actions */}
        <DashboardCard
          title="Quick Actions"
          icon={TrendingUp}
          iconColor="text-purple-600"
        >
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-purple-50 rounded-lg border border-purple-200 hover:bg-purple-100 transition-colors">
              <div className="flex items-center space-x-3">
                <UserCheck className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium text-purple-900">Review Registrations</p>
                  <p className="text-sm text-purple-700">12 pending</p>
                </div>
              </div>
            </button>

            <button className="w-full text-left p-3 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <div>
                  <p className="font-medium text-red-900">Handle Complaints</p>
                  <p className="text-sm text-red-700">8 active</p>
                </div>
              </div>
            </button>

            <button className="w-full text-left p-3 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-900">Generate Report</p>
                  <p className="text-sm text-green-700">Weekly summary</p>
                </div>
              </div>
            </button>

            <button className="w-full text-left p-3 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-900">Schedule Review</p>
                  <p className="text-sm text-blue-700">Probation assessments</p>
                </div>
              </div>
            </button>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};

export default Dashboard;