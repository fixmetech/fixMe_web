import React, { useState, useEffect } from 'react';
import { 
  UserCheck, 
  AlertTriangle, 
  Clock, 
  CheckCircle,
  Users,
  FileText,
  TrendingUp,
  Calendar,
  Loader2
} from 'lucide-react';
import StatsCard from './StatsCard';
import DashboardCard from './DashboardCard';
import moderatorApi from '../../../services/moderatorApi';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await moderatorApi.getDashboardStats();
      if (response.success) {
        setDashboardData(response.data);
      } else {
        setError(response.error || 'Failed to fetch dashboard data');
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch dashboard data');
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
        <span className="ml-2 text-gray-600">Loading dashboard...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
          <span className="text-red-800">Error loading dashboard: {error}</span>
        </div>
        <button 
          onClick={fetchDashboardData}
          className="mt-2 text-red-600 hover:text-red-700 underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No dashboard data available</p>
      </div>
    );
  }

  const stats = [
    {
      title: "Pending Registrations",
      value: dashboardData.stats.pendingRegistrations.toString(),
      icon: UserCheck,
      color: 'bg-orange-500',
      change: '+' + Math.max(0, dashboardData.pendingRegistrations?.length || 0),
      changeType: 'increase',
      urgent: dashboardData.stats.pendingRegistrations > 10
    },
    {
      title: 'Active Complaints',
      value: dashboardData.stats.activeComplaints.toString(),
      icon: AlertTriangle,
      color: 'bg-red-500',
      change: '+' + Math.max(0, dashboardData.recentComplaints?.length || 0),
      changeType: 'increase',
      urgent: dashboardData.stats.activeComplaints > 5
    },
    {
      title: 'On Probation',
      value: dashboardData.stats.techniciansonProbation.toString(),
      icon: Clock,
      color: 'bg-yellow-500',
      change: dashboardData.stats.techniciansonProbation > 0 ? '+' + dashboardData.stats.techniciansonProbation : '0',
      changeType: dashboardData.stats.techniciansonProbation > 0 ? 'increase' : 'neutral'
    },
    {
      title: 'Verified Technicians',
      value: dashboardData.stats.approvedTechnicians.toString(),
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '+' + Math.max(0, dashboardData.stats.approvedTechnicians),
      changeType: 'increase'
    }
  ];

  const formatTimeAgo = (date) => {
    if (!date) return 'Unknown';
    const now = new Date();
    const diffInHours = Math.floor((now - new Date(date)) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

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

  const getBadgeTypeDisplay = (badgeType) => {
    switch (badgeType) {
      case 'professional': return 'Professional';
      case 'experience': return 'Experience';
      case 'probation': return 'Probation';
      default: return 'Standard';
    }
  };

  const getBadgeTypeColor = (badgeType) => {
    switch (badgeType) {
      case 'professional': return 'bg-green-100 text-green-800';
      case 'experience': return 'bg-purple-100 text-purple-800';
      case 'probation': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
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
            {!dashboardData.pendingRegistrations || dashboardData.pendingRegistrations.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No pending registrations</p>
            ) : (
              dashboardData.pendingRegistrations.map(registration => (
                <div key={registration.id} className={`p-4 border-l-4 rounded-lg ${getPriorityColor(registration.priority)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{registration.name}</h4>
                    <span className="text-xs text-gray-500">{formatTimeAgo(registration.submittedAt)}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{registration.profession}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {registration.documents && registration.documents.slice(0, 3).map((doc, idx) => (
                        <span key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {doc}
                        </span>
                      ))}
                      {registration.documents && registration.documents.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          +{registration.documents.length - 3} more
                        </span>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${getBadgeTypeColor(registration.badgeType)}`}>
                      {getBadgeTypeDisplay(registration.badgeType)}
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
            {!dashboardData.recentComplaints || dashboardData.recentComplaints.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No recent complaints</p>
            ) : (
              dashboardData.recentComplaints.map(complaint => (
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
                    <span className="text-xs text-gray-500">{formatTimeAgo(complaint.submittedAt)}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-red-600">⭐ {complaint.rating}/5</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        complaint.status === 'investigating' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>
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
              {!dashboardData.probationTechnicians || dashboardData.probationTechnicians.length === 0 ? (
                <p className="text-gray-500 text-center py-4">No technicians on probation</p>
              ) : (
                dashboardData.probationTechnicians.map(tech => (
                  <div key={tech.id} className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">{tech.name}</h4>
                        <p className="text-sm text-gray-600">{tech.profession}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">⭐ {tech.rating > 0 ? tech.rating.toFixed(1) : 'No rating'}</p>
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
                ))
              )}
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
                  <p className="text-sm text-purple-700">{dashboardData.stats.pendingRegistrations} pending</p>
                </div>
              </div>
            </button>

            <button className="w-full text-left p-3 bg-red-50 rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <div>
                  <p className="font-medium text-red-900">Handle Complaints</p>
                  <p className="text-sm text-red-700">{dashboardData.stats.activeComplaints} active</p>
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
                  <p className="text-sm text-blue-700">{dashboardData.stats.techniciansonProbation} on probation</p>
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