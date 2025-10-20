import React, { useState, useEffect } from 'react';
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
  TrendingDown,
  Shield,
  Ban,
  Play
} from 'lucide-react';
import moderatorApi from '../../../services/moderatorApi';
import TechnicianDetailModal from './TechnicianDetailModal';

const TechnicianManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [badgeFilter, setBadgeFilter] = useState('all');
  const [professionFilter, setProfessionFilter] = useState('all');
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTechnician, setSelectedTechnician] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Set up authentication on component mount
  useEffect(() => {
    const moderatorId = localStorage.getItem('moderatorId') || 'demo-moderator-id';
    const moderatorEmail = localStorage.getItem('moderatorEmail') || 'admin@fixme.com';
    moderatorApi.setAuth(moderatorId, moderatorEmail);
    console.log('Authentication set up:', { moderatorId, moderatorEmail });
  }, []);

  // Fetch technicians from API
  const fetchTechnicians = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching technicians...');
      
      // Build query parameters
      const queryParams = new URLSearchParams({
        page: '1',
        limit: '100'
      });
      
      if (statusFilter !== 'all') queryParams.append('status', statusFilter);
      if (badgeFilter !== 'all') queryParams.append('badge', badgeFilter);
      if (professionFilter !== 'all') queryParams.append('serviceCategory', professionFilter);
      
      // Use direct fetch instead of moderatorApi service
      const response = await fetch(`http://localhost:3000/api/moderators/technicians?${queryParams}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'moderatorId': 'demo-moderator-id',
          'moderatorEmail': 'admin@fixme.com'
        }
      });
      
      console.log('Raw response status:', response.status);
      const data = await response.json();
      console.log('API response:', data);
      
      if (data.success) {
        setTechnicians(data.data || []);
        // Debug: Log badge types to see what values are coming from database
        console.log('Badge types from database:', data.data?.map(t => ({ name: t.name, badgeType: t.badgeType })));
      } else {
        setError(data.error || 'Failed to fetch technicians');
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch technicians');
      console.error('Error fetching technicians:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load technicians on component mount and filter changes
  useEffect(() => {
    fetchTechnicians();
  }, [statusFilter, badgeFilter, professionFilter]);

  // Handle promote technician
  const handlePromote = async (technicianId, badgeType = 'experience') => {
    try {
      const response = await moderatorApi.promoteTechnician(technicianId, badgeType);
      if (response.success) {
        await fetchTechnicians(); // Refresh data
      } else {
        setError(response.error || 'Failed to promote technician');
      }
    } catch (err) {
      setError(err.message || 'Failed to promote technician');
      console.error('Error promoting technician:', err);
    }
  };

  // Handle status change
  const handleStatusChange = async (technicianId, newStatus, reason = null) => {
    try {
      const response = await moderatorApi.updateTechnicianStatus(technicianId, newStatus, reason);
      if (response.success) {
        await fetchTechnicians(); // Refresh data
      } else {
        setError(response.error || 'Failed to update technician status');
      }
    } catch (err) {
      setError(err.message || 'Failed to update technician status');
      console.error('Error updating technician status:', err);
    }
  };

  // Handle view technician details
  const handleViewDetails = async (technician) => {
    setSelectedTechnician(technician);
    setShowDetailModal(true);
  };

  const filteredTechnicians = technicians.filter(tech => {
    const matchesSearch = 
      tech.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.serviceCategory?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': 
      case 'active': return 'text-green-600 bg-green-100 border-green-200';
      case 'probation': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'suspended': return 'text-red-600 bg-red-100 border-red-200';
      case 'inactive': 
      case 'pending': return 'text-gray-600 bg-gray-100 border-gray-200';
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

  const getBadgeLabel = (type) => {
    switch (type) {
      case 'professional': return 'Verified Professional';
      case 'experience': return 'Verified by Experience';
      case 'probation': return 'On Probation';
      default: return type || 'New';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'approved': return 'Active';
      case 'probation': return 'On Probation';
      case 'suspended': return 'Suspended';
      case 'pending': return 'Pending';
      case 'rejected': return 'Rejected';
      default: return status;
    }
  };

  const getCompletionRate = (completed, total) => {
    return total > 0 ? ((completed / total) * 100).toFixed(1) : 0;
  };

  const calculateProbationJobsRemaining = (technician) => {
    const badgeType = technician.badgeType || technician.verificationType;
    if (badgeType !== 'probation' && technician.status !== 'probation') return 0;
    const maxProbationJobs = 3;
    const currentJobs = technician.totalJobs || 0;
    return Math.max(0, maxProbationJobs - currentJobs);
  };

  // Helper function to determine if technician can be promoted
  const canBePromoted = (technician) => {
    const badgeType = technician.badgeType || technician.verificationType;
    return (
      badgeType === 'probation' || 
      technician.status === 'probation' ||
      !badgeType || // New technicians without badge type
      badgeType === 'new'
    );
  };

  // Get promote button text based on current badge type
  const getPromoteButtonText = (technician) => {
    const badgeType = technician.badgeType || technician.verificationType;
    if (!badgeType || badgeType === 'new') {
      return 'Assign Badge';
    }
    return 'Promote';
  };

  const professions = Array.from(new Set(technicians.map(tech => tech.serviceCategory || tech.profession).filter(Boolean)));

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
                {technicians.filter(t => t.status === 'approved' || t.status === 'active').length}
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
                {technicians.filter(t => t.status === 'probation' || t.badgeType === 'probation' || t.verificationType === 'probation').length}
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
                {technicians.length > 0 
                  ? (technicians.reduce((sum, t) => sum + (t.rating || 0), 0) / technicians.length).toFixed(1)
                  : '0.0'
                }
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
            <option value="approved">Active</option>
            <option value="probation">On Probation</option>
            <option value="suspended">Suspended</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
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
            <option value="all">All Categories</option>
            {professions.map(profession => (
              <option key={profession} value={profession}>{profession}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Technicians List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <p className="mt-2 text-gray-500">Loading technicians...</p>
          </div>
        ) : (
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
                          src={technician.profilePictureUrl || 'https://via.placeholder.com/40x40/9CA3AF/FFFFFF?text=T'}
                          alt={technician.name}
                          className="h-10 w-10 rounded-full mr-4 object-cover"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{technician.name}</div>
                          <div className="text-sm text-gray-500">{technician.serviceCategory}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {technician.address}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(technician.badgeType || technician.verificationType)}`}>
                          {getBadgeLabel(technician.badgeType || technician.verificationType)}
                        </span>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span className="text-sm font-medium text-gray-900">{technician.rating || '0.0'}</span>
                          <span className="text-sm text-gray-500 ml-1">({technician.reviewCount || 0} reviews)</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Jobs Completed</span>
                          <span className="text-sm font-medium text-gray-900">
                            {technician.totalJobs || 0}
                          </span>
                        </div>
                        {(technician.badgeType === 'probation' || technician.verificationType === 'probation' || technician.status === 'probation') && (
                          <div className="text-xs text-yellow-600">
                            Max 3 jobs - {calculateProbationJobsRemaining(technician)} remaining
                          </div>
                        )}
                        {(!technician.badgeType && !technician.verificationType) && (
                          <div className="text-xs text-gray-600">
                            New technician - awaiting badge assignment
                          </div>
                        )}
                        <div className="text-xs text-gray-500">
                          Rating: {technician.rating || '0.0'}/5.0
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-2">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(technician.status)}`}>
                          {getStatusLabel(technician.status)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {technician.updatedAt 
                          ? new Date(technician.updatedAt).toLocaleDateString()
                          : 'N/A'
                        }
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleViewDetails(technician)}
                          className="text-purple-600 hover:text-purple-700 flex items-center"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTechnicians.length === 0 && !loading && (
              <div className="text-center py-8">
                <p className="text-gray-500">No technicians found matching your criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Technician Detail Modal */}
      {showDetailModal && selectedTechnician && (
        <TechnicianDetailModal
          technician={selectedTechnician}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedTechnician(null);
          }}
          onPromote={handlePromote}
          onStatusChange={handleStatusChange}
          onRefresh={fetchTechnicians}
        />
      )}
    </div>
  );
};

export default TechnicianManagement;