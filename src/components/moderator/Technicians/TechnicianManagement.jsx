import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  Star,
  Award,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

const TechnicianManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [badgeFilter, setBadgeFilter] = useState('all');
  const [professionFilter, setProfessionFilter] = useState('all');

  const technicians = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+94 77 123 4567',
      profession: 'Electrician',
      location: 'Colombo, Sri Lanka',
      joinedDate: '2023-08-15',
      status: 'active',
      badge: 'professional',
      rating: 4.8,
      totalJobs: 156,
      completedJobs: 152,
      cancelledJobs: 4,
      earnings: 245000,
      lastActive: '2024-01-15 10:30 AM',
      probationStatus: null,
      specializations: ['Residential Wiring', 'Commercial Electrical', 'Solar Installation'],
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike.chen@email.com',
      phone: '+94 77 234 5678',
      profession: 'Plumber',
      location: 'Kandy, Sri Lanka',
      joinedDate: '2023-10-22',
      status: 'active',
      badge: 'experience',
      rating: 4.6,
      totalJobs: 89,
      completedJobs: 85,
      cancelledJobs: 4,
      earnings: 178000,
      lastActive: '2024-01-14 03:45 PM',
      probationStatus: null,
      specializations: ['Pipe Installation', 'Leak Repair', 'Bathroom Renovation'],
      avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      id: 3,
      name: 'Tom Rodriguez',
      email: 'tom.rodriguez@email.com',
      phone: '+94 77 345 6789',
      profession: 'Electrician',
      location: 'Galle, Sri Lanka',
      joinedDate: '2024-01-05',
      status: 'probation',
      badge: 'probation',
      rating: 4.2,
      totalJobs: 2,
      completedJobs: 2,
      cancelledJobs: 0,
      earnings: 8500,
      lastActive: '2024-01-15 09:15 AM',
      probationStatus: {
        jobsRemaining: 1,
        daysLeft: 25,
        startDate: '2024-01-05'
      },
      specializations: ['Basic Electrical', 'Wiring Repair'],
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      id: 4,
      name: 'Sarah Ahmed',
      email: 'sarah.ahmed@email.com',
      phone: '+94 77 456 7890',
      profession: 'Mechanic',
      location: 'Negombo, Sri Lanka',
      joinedDate: '2023-06-10',
      status: 'suspended',
      badge: 'professional',
      rating: 3.8,
      totalJobs: 67,
      completedJobs: 58,
      cancelledJobs: 9,
      earnings: 134000,
      lastActive: '2024-01-10 11:20 AM',
      probationStatus: null,
      specializations: ['Engine Repair', 'Brake Service', 'Oil Change'],
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const filteredTechnicians = technicians.filter(tech => {
    const matchesSearch = 
      tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || tech.status === statusFilter;
    const matchesBadge = badgeFilter === 'all' || tech.badge === badgeFilter;
    const matchesProfession = professionFilter === 'all' || tech.profession === professionFilter;
    
    return matchesSearch && matchesStatus && matchesBadge && matchesProfession;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100 border-green-200';
      case 'probation': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'suspended': return 'text-red-600 bg-red-100 border-red-200';
      case 'inactive': return 'text-gray-600 bg-gray-100 border-gray-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'professional': return 'text-green-600 bg-green-100';
      case 'experience': return 'text-purple-600 bg-purple-100';
      case 'probation': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getBadgeLabel = (badge) => {
    switch (badge) {
      case 'professional': return 'Verified Professional';
      case 'experience': return 'Verified by Experience';
      case 'probation': return 'On Probation';
      default: return badge;
    }
  };

  const getCompletionRate = (completed, total) => {
    return total > 0 ? ((completed / total) * 100).toFixed(1) : 0;
  };

  const professions = Array.from(new Set(technicians.map(tech => tech.profession)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Technician Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage technician performance</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            {filteredTechnicians.length} technicians
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg mr-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">
                {technicians.filter(t => t.status === 'active').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-lg mr-4">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">On Probation</p>
              <p className="text-2xl font-bold text-gray-900">
                {technicians.filter(t => t.status === 'probation').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg mr-4">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Suspended</p>
              <p className="text-2xl font-bold text-gray-900">
                {technicians.filter(t => t.status === 'suspended').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg mr-4">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Rating</p>
              <p className="text-2xl font-bold text-gray-900">
                {(technicians.reduce((sum, t) => sum + t.rating, 0) / technicians.length).toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search technicians..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="probation">On Probation</option>
            <option value="suspended">Suspended</option>
            <option value="inactive">Inactive</option>
          </select>
          
          <select
            value={badgeFilter}
            onChange={(e) => setBadgeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Badges</option>
            <option value="professional">Verified Professional</option>
            <option value="experience">Verified by Experience</option>
            <option value="probation">On Probation</option>
          </select>

          <select
            value={professionFilter}
            onChange={(e) => setProfessionFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Professions</option>
            {professions.map(profession => (
              <option key={profession} value={profession}>{profession}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Technicians List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Technician
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Badge & Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Active
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTechnicians.map((technician) => (
                <tr key={technician.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={technician.avatar}
                        alt={technician.name}
                        className="h-10 w-10 rounded-full mr-4"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{technician.name}</div>
                        <div className="text-sm text-gray-500">{technician.profession}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {technician.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(technician.badge)}`}>
                        {getBadgeLabel(technician.badge)}
                      </span>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span className="text-sm font-medium text-gray-900">{technician.rating}</span>
                        <span className="text-sm text-gray-500 ml-1">({technician.totalJobs} jobs)</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Completion Rate</span>
                        <span className="text-sm font-medium text-gray-900">
                          {getCompletionRate(technician.completedJobs, technician.totalJobs)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${getCompletionRate(technician.completedJobs, technician.totalJobs)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500">
                        LKR {technician.earnings.toLocaleString()} earned
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(technician.status)}`}>
                        {technician.status.charAt(0).toUpperCase() + technician.status.slice(1)}
                      </span>
                      {technician.probationStatus && (
                        <div className="text-xs text-yellow-600">
                          {technician.probationStatus.jobsRemaining} jobs left
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {technician.lastActive}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="text-purple-600 hover:text-purple-700 flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </button>
                      {technician.status === 'probation' && (
                        <button className="text-green-600 hover:text-green-700 text-xs">
                          Promote
                        </button>
                      )}
                      {technician.status === 'suspended' && (
                        <button className="text-blue-600 hover:text-blue-700 text-xs">
                          Reactivate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredTechnicians.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No technicians found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TechnicianManagement;