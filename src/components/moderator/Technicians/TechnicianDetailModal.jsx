import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Star,
  Award,
  Clock,
  Calendar,
  AlertTriangle,
  Shield,
  Ban,
  Play,
  MessageCircle,
  Briefcase
} from 'lucide-react';
import moderatorApi from '../../../services/moderatorApi';

const TechnicianDetailModal = ({ technician, onClose, onPromote, onStatusChange, onRefresh }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [technicianDetails, setTechnicianDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch detailed technician data
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const response = await moderatorApi.getTechnician(technician.id);
        if (response.success) {
          setTechnicianDetails(response.data);
        } else {
          setError(response.error || 'Failed to fetch technician details');
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch technician details');
        console.error('Error fetching technician details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (technician.id) {
      fetchDetails();
    }
  }, [technician.id]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'complaints', label: 'Complaints', icon: AlertTriangle },
  ];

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
      default: return badge || 'New';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
      case 'active': return 'text-green-600 bg-green-100 border-green-200';
      case 'probation': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'suspended': return 'text-red-600 bg-red-100 border-red-200';
      case 'pending': return 'text-gray-600 bg-gray-100 border-gray-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const handleAction = async (action, ...args) => {
    try {
      if (action === 'promote') {
        await onPromote(...args);
      } else if (action === 'statusChange') {
        await onStatusChange(...args);
      }
      onRefresh();
      onClose();
    } catch (err) {
      setError(err.message || 'Action failed');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Invalid Date';
    }
  };

  const renderStarRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 text-yellow-400 fill-current opacity-50" />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }
    
    return stars;
  };

  if (!technician) return null;

  return createPortal(
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 flex justify-between items-center p-6 border-b border-gray-200">
          <div className="flex items-center">
            <img
              src={technician.profilePictureUrl || 'https://via.placeholder.com/60x60/9CA3AF/FFFFFF?text=T'}
              alt={technician.name}
              className="w-12 h-12 rounded-full mr-4 object-cover"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900">{technician.name}</h2>
              <p className="text-gray-600">{technician.serviceCategory}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex-shrink-0 border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.id === 'reviews' && technicianDetails?.feedback && (
                    <span className="bg-gray-200 text-gray-700 px-2 py-0.5 text-xs rounded-full">
                      {technicianDetails.feedback.length}
                    </span>
                  )}
                  {tab.id === 'complaints' && technicianDetails?.complaints && (
                    <span className="bg-red-200 text-red-700 px-2 py-0.5 text-xs rounded-full">
                      {technicianDetails.complaints.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 min-h-0">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-500">Loading details...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <AlertTriangle className="h-5 w-5 text-red-400" />
                <div className="ml-3">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <div className="space-y-6 pb-4">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <Mail className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-900">{technician.email}</span>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-900">{technician.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-900">{technician.address}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-5 h-5 text-gray-400 mr-3" />
                          <span className="text-gray-900">
                            Joined: {formatDate(technician.registeredAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Professional Details</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Badge Type:</span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(technician.badgeType)}`}>
                            {getBadgeLabel(technician.badgeType)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(technician.status)}`}>
                            {technician.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Rating:</span>
                          <div className="flex items-center space-x-1">
                            {renderStarRating(technician.rating || 0)}
                            <span className="text-sm text-gray-600 ml-2">
                              {technician.rating || '0.0'} ({technician.reviewCount || 0} reviews)
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Total Jobs:</span>
                          <span className="text-gray-900 font-medium">{technician.totalJobs || 0}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Experience:</span>
                          <span className="text-gray-900 font-medium">{technician.experience || 0} years</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Specializations */}
                  {technician.specializations && technician.specializations.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Specializations</h3>
                      <div className="flex flex-wrap gap-2">
                        {technician.specializations.map((spec, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4 border-t border-gray-200">
                    {(technician.badgeType === 'probation' || technician.status === 'probation') && (
                      <button
                        onClick={() => handleAction('promote', technician.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
                      >
                        <Shield className="w-4 h-4" />
                        <span>Promote to Experience</span>
                      </button>
                    )}
                    
                    {technician.status === 'suspended' && (
                      <button
                        onClick={() => handleAction('statusChange', technician.id, 'approved')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                      >
                        <Play className="w-4 h-4" />
                        <span>Reactivate</span>
                      </button>
                    )}
                    
                    {(technician.status === 'approved' || technician.status === 'active') && (
                      <button
                        onClick={() => handleAction('statusChange', technician.id, 'suspended')}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center space-x-2"
                      >
                        <Ban className="w-4 h-4" />
                        <span>Suspend</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4 h-full">
                  <h3 className="text-lg font-semibold text-gray-900 sticky top-0 bg-white py-2 border-b border-gray-100">Customer Reviews</h3>
                  {technicianDetails?.feedback && technicianDetails.feedback.length > 0 ? (
                    <div className="space-y-4 pb-4">
                      {technicianDetails.feedback.map((review) => (
                        <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                                <User className="w-4 h-4 text-gray-600" />
                              </div>
                              <span className="font-medium text-gray-900">
                                {review.customerName || 'Anonymous'}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              {renderStarRating(review.rating || 0)}
                              <span className="text-sm text-gray-600 ml-1">
                                {review.rating || 0}/5
                              </span>
                            </div>
                          </div>
                          {review.comment && (
                            <p className="text-gray-700 mb-2">{review.comment}</p>
                          )}
                          <p className="text-sm text-gray-500">
                            {formatDate(review.createdAt)}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No reviews yet</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'complaints' && (
                <div className="space-y-4 h-full">
                  <h3 className="text-lg font-semibold text-gray-900 sticky top-0 bg-white py-2 border-b border-gray-100">Complaints</h3>
                  {technicianDetails?.complaints && technicianDetails.complaints.length > 0 ? (
                    <div className="space-y-4 pb-4">
                      {technicianDetails.complaints.map((complaint) => (
                        <div key={complaint.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                              <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                              <span className="font-medium text-gray-900">
                                {complaint.customer?.name || 'Anonymous'}
                              </span>
                            </div>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              complaint.complaint?.status === 'resolved' 
                                ? 'bg-green-100 text-green-800'
                                : complaint.complaint?.status === 'investigating'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {complaint.complaint?.status || 'pending'}
                            </span>
                          </div>
                          <p className="text-gray-700 mb-2">{complaint.complaint?.description}</p>
                          <p className="text-sm text-gray-500">
                            Filed on: {formatDate(complaint.createdAt)}
                          </p>
                          {complaint.service && (
                            <p className="text-sm text-gray-500">
                              Service: {complaint.service.name} - {formatDate(complaint.service.date)}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">No complaints filed</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default TechnicianDetailModal;