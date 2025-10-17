import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  MessageSquare,
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  User,
  Calendar,
  Star,
  RefreshCw,
  Wifi,
  WifiOff
} from 'lucide-react';
import ComplaintModal from './ComplaintModal';
import complaintApi from '../../../services/complaintApi';

const CustomerComplaints = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    investigating: 0,
    resolved: 0,
    rejected: 0
  });

  // Test connection and load data on component mount
  useEffect(() => {
    checkConnection();
    loadComplaints();
    loadStats();
  }, []);

  // Reload complaints when filters change
  useEffect(() => {
    if (isConnected) {
      loadComplaints();
    }
  }, [statusFilter, severityFilter, isConnected]);

  // Check backend connection
  const checkConnection = async () => {
    try {
      const result = await complaintApi.testConnection();
      setIsConnected(result.success);
      if (!result.success) {
        setError('Unable to connect to backend server');
      }
    } catch (error) {
      console.error('Connection test failed:', error);
      setIsConnected(false);
      setError('Backend server is not available');
    }
  };

  // Load complaints from backend
  const loadComplaints = async () => {
    if (!isConnected) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const filters = {};
      if (statusFilter !== 'all') filters.status = statusFilter;
      if (severityFilter !== 'all') filters.severity = severityFilter;
      
      const response = await complaintApi.getComplaints(filters);
      
      if (response.success) {
        setComplaints(response.data || []);
      } else {
        setError(response.message || 'Failed to load complaints');
      }
    } catch (error) {
      console.error('Error loading complaints:', error);
      setError('Failed to load complaints: ' + error.message);
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  // Load complaint statistics
  const loadStats = async () => {
    try {
      const response = await complaintApi.getComplaintStats();
      if (response.success) {
        setStats(response.data || stats);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  // Refresh data
  const handleRefresh = async () => {
    await checkConnection();
    if (isConnected) {
      await Promise.all([loadComplaints(), loadStats()]);
    }
  };

  // Filter complaints based on search term
  const filteredComplaints = complaints.filter(complaint => {
    if (!searchTerm) return true;
    
    const searchLower = searchTerm.toLowerCase();
    return (
      complaint.customer?.name?.toLowerCase().includes(searchLower) ||
      complaint.customer?.email?.toLowerCase().includes(searchLower) ||
      complaint.technician?.name?.toLowerCase().includes(searchLower) ||
      complaint.complaint?.title?.toLowerCase().includes(searchLower) ||
      complaint.complaint?.description?.toLowerCase().includes(searchLower)
    );
  });

  // Handle complaint resolution
  const handleResolve = async (complaintId, resolution) => {
    try {
      const response = await complaintApi.resolveComplaint(complaintId, resolution);
      if (response.success) {
        await loadComplaints();
        await loadStats();
        closeModal();
      } else {
        alert('Failed to resolve complaint: ' + response.message);
      }
    } catch (error) {
      console.error('Error resolving complaint:', error);
      alert('Error resolving complaint: ' + error.message);
    }
  };

  const handleStatusUpdate = async (complaintId, newStatus, notes = '') => {
    try {
      const response = await complaintApi.updateComplaintStatus(complaintId, newStatus, notes);
      if (response.success) {
        await loadComplaints();
        await loadStats();
      } else {
        alert('Failed to update status: ' + response.message);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating status: ' + error.message);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'investigating': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'resolved': return 'text-green-600 bg-green-100 border-green-200';
      case 'rejected': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'low': return 'text-blue-600 bg-blue-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      case 'urgent': return 'text-red-800 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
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

  const openModal = (complaint) => {
    setSelectedComplaint(complaint);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedComplaint(null);
    setShowModal(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <span className="ml-3 text-gray-600">Loading complaints...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Customer Complaints</h1>
              <p className="text-gray-600">Manage and resolve customer complaints</p>
            </div>
            
            {/* Connection Status */}
            <div className="flex items-center space-x-4">
              <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                isConnected 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {isConnected ? <Wifi className="w-4 h-4 mr-1" /> : <WifiOff className="w-4 h-4 mr-1" />}
                {isConnected ? 'Connected' : 'Disconnected'}
              </div>
              
              <button
                onClick={handleRefresh}
                className="flex items-center px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                disabled={loading}
              >
                <RefreshCw className={`w-4 h-4 mr-1 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
              <span className="text-red-700">{error}</span>
            </div>
          </div>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <MessageSquare className="w-8 h-8 text-gray-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Investigating</p>
                <p className="text-2xl font-bold text-blue-600">{stats.investigating}</p>
              </div>
              <Search className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-400" />
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search complaints..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="investigating">Investigating</option>
                  <option value="resolved">Resolved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Severity</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {filteredComplaints.length === 0 ? (
            <div className="p-12 text-center">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No complaints found</h3>
              <p className="text-gray-500">
                {complaints.length === 0 
                  ? 'There are no complaints in the system.'
                  : 'No complaints match your current filters.'
                }
              </p>
              {!isConnected && (
                <button
                  onClick={handleRefresh}
                  className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Try Reconnecting
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Technician
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Complaint
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Service
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Severity
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredComplaints.map((complaint) => (
                    <tr key={complaint.id || complaint.complaintId} className="hover:bg-gray-50">
                      {/* Customer */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                            {complaint.customer?.avatar ? (
                              <img
                                src={complaint.customer.avatar}
                                alt={complaint.customer.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              <User className="w-5 h-5 text-purple-600" />
                            )}
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">
                              {complaint.customer?.name || 'Unknown'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {complaint.customer?.email || 'N/A'}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Technician */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">
                              {complaint.technician?.name || 'Unknown'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {complaint.technician?.profession || 'N/A'}
                            </p>
                            {complaint.technician?.badge && (
                              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(complaint.technician.badge)}`}>
                                {getBadgeLabel(complaint.technician.badge)}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Complaint */}
                      <td className="px-6 py-4">
                        <div className="max-w-xs">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {complaint.complaint?.title || 'No Title'}
                          </p>
                          <p className="text-sm text-gray-500 truncate">
                            {complaint.complaint?.description || 'No Description'}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {formatDate(complaint.complaint?.submittedAt)}
                          </p>
                        </div>
                      </td>

                      {/* Service */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {complaint.service?.name || 'Unknown Service'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {complaint.service?.date || 'N/A'}
                          </p>
                          <p className="text-sm text-gray-500">
                            LKR {complaint.service?.price?.toLocaleString() || '0'}
                          </p>
                        </div>
                      </td>

                      {/* Severity */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(complaint.complaint?.severity)}`}>
                          {complaint.complaint?.severity?.charAt(0).toUpperCase() + complaint.complaint?.severity?.slice(1) || 'Unknown'}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(complaint.complaint?.status)}`}>
                          {complaint.complaint?.status?.charAt(0).toUpperCase() + complaint.complaint?.status?.slice(1) || 'Unknown'}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => openModal(complaint)}
                            className="text-purple-600 hover:text-purple-700 flex items-center"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && selectedComplaint && (
          <ComplaintModal
            complaint={selectedComplaint}
            onClose={closeModal}
            onResolve={handleResolve}
            onStatusUpdate={handleStatusUpdate}
          />
        )}
      </div>
    </div>
  );
};

export default CustomerComplaints;
