import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  XCircle,
  Clock,
  User,
  FileText,
  Camera,
  Phone,
  Award,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import RegistrationModal from './RegistrationModal';
import moderatorApi from '../../../services/moderatorApi';

const TechnicianRegistrations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  // API state
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingCount, setPendingCount] = useState(0);

  // Fetch registrations from API
  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await moderatorApi.getAllRegistrations();
      
      if (response.success) {
        setRegistrations(response.data || []);
        const pending = (response.data || []).filter(reg => reg.status === 'pending').length;
        setPendingCount(pending);
      } else {
        setError(response.error || 'Failed to fetch registrations');
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch registrations');
      console.error('Error fetching registrations:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load registrations on component mount
  useEffect(() => {
    fetchRegistrations();
  }, []);

  // Handle registration approval
  const handleApprove = async (registrationId, badgeType) => {
    try {
      setLoading(true);
      const response = await moderatorApi.reviewRegistration(registrationId, 'approved', null, badgeType);
      
      if (response.success) {
        // Update local state
        setRegistrations(prev => 
          prev.map(reg => 
            reg.id === registrationId 
              ? { ...reg, status: 'approved', badgeType, reviewedAt: new Date().toISOString() }
              : reg
          )
        );
        setPendingCount(prev => prev - 1);
        console.log(`Registration ${registrationId} approved with badge: ${badgeType}`);
      } else {
        setError(response.error || 'Failed to approve registration');
      }
    } catch (err) {
      setError(err.message || 'Failed to approve registration');
      console.error('Error approving registration:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle registration rejection
  const handleReject = async (registrationId, reason) => {
    try {
      setLoading(true);
      const response = await moderatorApi.reviewRegistration(registrationId, 'rejected', reason);
      
      if (response.success) {
        // Update local state
        setRegistrations(prev => 
          prev.map(reg => 
            reg.id === registrationId 
              ? { ...reg, status: 'rejected', rejectionReason: reason, reviewedAt: new Date().toISOString() }
              : reg
          )
        );
        setPendingCount(prev => prev - 1);
        console.log(`Registration ${registrationId} rejected for reason: ${reason}`);
      } else {
        setError(response.error || 'Failed to reject registration');
      }
    } catch (err) {
      setError(err.message || 'Failed to reject registration');
      console.error('Error rejecting registration:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get document URL
  const getDocumentUrl = async (registrationId, documentType) => {
    try {
      const response = await moderatorApi.getDocumentUrl(registrationId, documentType);
      if (response.success) {
        return response.data.signedUrl;
      } else {
        throw new Error(response.error || 'Failed to get document URL');
      }
    } catch (err) {
      console.error('Error getting document URL:', err);
      throw err;
    }
  };

  const filteredRegistrations = registrations.filter(registration => {
    const matchesSearch = 
      (registration.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (registration.profession || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (registration.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || registration.status === statusFilter;
    const matchesType = typeFilter === 'all' || registration.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'reviewing': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'approved': return 'text-green-600 bg-green-100 border-green-200';
      case 'rejected': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'professional': return 'text-green-600 bg-green-100';
      case 'experience': return 'text-purple-600 bg-purple-100';
      case 'probation': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case 'professional': return 'Verified Professional';
      case 'experience': return 'Verified by Experience';
      case 'probation': return 'On Probation';
      default: return type;
    }
  };

  const getVerificationIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const openModal = (registration) => {
    setSelectedRegistration(registration);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedRegistration(null);
    setShowModal(false);
  };

  // Loading state
  if (loading && registrations.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <span className="ml-3 text-gray-600">Loading registrations...</span>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error Loading Registrations</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
              <button
                onClick={fetchRegistrations}
                className="mt-3 text-sm bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Technician Registrations</h1>
          <p className="text-gray-600 mt-1">Review and verify technician applications</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            {filteredRegistrations.length} registrations
            {pendingCount > 0 && (
              <span className="ml-2 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
                {pendingCount} pending
              </span>
            )}
          </span>
          <button
            onClick={fetchRegistrations}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg flex items-center"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Refresh
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search registrations..."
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
            <option value="pending">Pending</option>
            <option value="reviewing">Reviewing</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="professional">Professional</option>
            <option value="experience">Experience</option>
            <option value="probation">Probation</option>
          </select>
        </div>
      </div>

      {/* Registrations List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profession
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Verification Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRegistrations.map((registration) => (
                <tr key={registration.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-purple-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{registration.name || 'N/A'}</div>
                        <div className="text-sm text-gray-500">{registration.email || 'N/A'}</div>
                        <div className="text-sm text-gray-500">{registration.phone || 'N/A'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{registration.serviceCategory || 'N/A'}</div>
                    <div className="text-sm text-gray-500">{registration.serviceRadius || 'N/A'} Km Service Radius</div>
                    <div className="text-sm text-gray-500">{registration.address|| 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(registration.badgeType || 'pending')}`}>
                      {getTypeBadge(registration.badgeType || 'pending')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(registration.idProofUrl ? 'approved' : 'pending')}
                        <span className="text-xs text-gray-600">Identity</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(registration.profilePictureUrl ? 'approved' : 'pending')}
                        <span className="text-xs text-gray-600">Profile Picture</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(registration.certificateUrls && registration.certificateUrls.length > 0 ? 'approved' : 'pending')}
                        <span className="text-xs text-gray-600">Skills</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(registration.status || 'pending')}`}>
                      {(registration.status || 'pending').charAt(0).toUpperCase() + (registration.status || 'pending').slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal(registration)}
                        className="text-purple-600 hover:text-purple-700 flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Review
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRegistrations.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No registrations found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Registration Modal */}
      {showModal && selectedRegistration && (
        <RegistrationModal
          registration={selectedRegistration}
          onClose={closeModal}
          onApprove={handleApprove}
          onReject={handleReject}
          getDocumentUrl={getDocumentUrl}
          loading={loading}
        />
      )}
    </div>
  );
};

export default TechnicianRegistrations;