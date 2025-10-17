import React, { useState } from 'react';
import { 
  X, 
  User, 
  Calendar, 
  DollarSign,
  FileText,
  Camera,
  Star,
  Phone,
  Mail,
  MapPin,
  Award,
  AlertTriangle,
  CheckCircle,
  MessageSquare
} from 'lucide-react';

const ComplaintModal = ({ complaint, onClose, onResolve }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [resolution, setResolution] = useState({
    action: '',
    refundAmount: 0,
    notes: '',
    technicianAction: ''
  });

  const tabs = [
    { id: 'details', label: 'Complaint Details', icon: FileText },
    { id: 'service', label: 'Service Info', icon: Calendar },
    { id: 'evidence', label: 'Evidence', icon: Camera },
    { id: 'resolution', label: 'Resolution', icon: CheckCircle }
  ];

  const handleSubmitResolution = () => {
    onResolve(complaint.id, resolution);
    onClose();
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

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'low': return 'text-blue-600 bg-blue-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      case 'urgent': return 'text-red-800 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const renderDetails = () => (
    <div className="space-y-6">
      {/* Complaint Overview */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-red-900">{complaint.complaint.title}</h3>
          <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getSeverityColor(complaint.complaint.severity)}`}>
            {complaint.complaint.severity.charAt(0).toUpperCase() + complaint.complaint.severity.slice(1)} Severity
          </span>
        </div>
        <p className="text-red-800 mb-4">{complaint.complaint.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-red-900">Category:</span>
            <span className="ml-2 text-red-700">{complaint.complaint.category.replace('_', ' ').toUpperCase()}</span>
          </div>
          <div>
            <span className="font-medium text-red-900">Submitted:</span>
            <span className="ml-2 text-red-700">{complaint.complaint.submittedAt}</span>
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
        <div className="flex items-start space-x-4">
          <img
            src={complaint.customer.avatar}
            alt={complaint.customer.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <User className="w-4 h-4 text-gray-500" />
                <span className="font-medium text-gray-900">{complaint.customer.name}</span>
              </div>
              <div className="flex items-center space-x-2 mb-2">
                <Mail className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{complaint.customer.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-500" />
                <span className="text-gray-700">{complaint.customer.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technician Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Technician Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <User className="w-4 h-4 text-gray-500" />
              <span className="font-medium text-gray-900">{complaint.technician.name}</span>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <Mail className="w-4 h-4 text-gray-500" />
              <span className="text-gray-700">{complaint.technician.email}</span>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <Phone className="w-4 h-4 text-gray-500" />
              <span className="text-gray-700">{complaint.technician.phone}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700">{complaint.technician.profession}</span>
            </div>
          </div>
          <div>
            <div className="mb-3">
              <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getBadgeColor(complaint.technician.badge)}`}>
                {getBadgeLabel(complaint.technician.badge)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="font-medium text-gray-900">{complaint.technician.rating}</span>
              <span className="text-gray-500">rating</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderService = () => (
    <div className="space-y-6">
      {/* Service Details */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">Service Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <FileText className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Service:</span>
              <span className="text-blue-800">{complaint.service.name}</span>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Date:</span>
              <span className="text-blue-800">{complaint.service.date}</span>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Time:</span>
              <span className="text-blue-800">{complaint.service.time}</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Amount:</span>
              <span className="text-blue-800">LKR {complaint.service.price.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Service Timeline */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Timeline</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div>
              <p className="font-medium text-gray-900">Service Booked</p>
              <p className="text-sm text-gray-600">{complaint.service.date} - Customer booked the service</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <div>
              <p className="font-medium text-gray-900">Service Completed</p>
              <p className="text-sm text-gray-600">{complaint.service.date} - Technician marked service as completed</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div>
              <p className="font-medium text-gray-900">Complaint Filed</p>
              <p className="text-sm text-gray-600">{complaint.complaint.submittedAt} - Customer filed complaint</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEvidence = () => (
    <div className="space-y-6">
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Evidence Submitted</h3>
        
        {complaint.complaint?.evidence && complaint.complaint.evidence.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {complaint.complaint.evidence.map((evidence, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                {evidence.url ? (
                  // If evidence has URL, show image/video
                  <div className="mb-3">
                    {evidence.fileName?.toLowerCase().includes('.mp4') || 
                     evidence.fileName?.toLowerCase().includes('.mov') || 
                     evidence.fileName?.toLowerCase().includes('.avi') ? (
                      <video 
                        src={evidence.url} 
                        controls 
                        className="w-full h-40 object-cover rounded-lg"
                      />
                    ) : (
                      <img 
                        src={evidence.url} 
                        alt={evidence.fileName || `Evidence ${index + 1}`}
                        className="w-full h-40 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                    )}
                    <div className="bg-gray-100 rounded-lg p-8 text-center hidden">
                      <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Unable to load media</p>
                    </div>
                  </div>
                ) : (
                  // Fallback for evidence without URL
                  <div className="bg-gray-100 rounded-lg p-8 text-center mb-3">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">{evidence.fileName || evidence}</p>
                  </div>
                )}
                
                <div className="mb-2">
                  <p className="text-sm font-medium text-gray-900">
                    {evidence.fileName || `Evidence ${index + 1}`}
                  </p>
                  {evidence.uploadedAt && (
                    <p className="text-xs text-gray-500">
                      Uploaded: {new Date(evidence.uploadedAt).toLocaleString()}
                    </p>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  {evidence.url ? (
                    <>
                      <a 
                        href={evidence.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 text-center"
                      >
                        View
                      </a>
                      <a 
                        href={evidence.url} 
                        download={evidence.fileName}
                        className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700 text-center"
                      >
                        Download
                      </a>
                    </>
                  ) : (
                    <button className="w-full bg-gray-400 text-white px-3 py-2 rounded text-sm cursor-not-allowed">
                      Evidence Not Available
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No evidence submitted with this complaint</p>
          </div>
        )}
      </div>

      {/* Investigation Notes */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-yellow-900 mb-4">Investigation Notes</h3>
        <textarea
          rows={4}
          className="w-full px-3 py-2 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          placeholder="Add your investigation notes here..."
        />
      </div>
    </div>
  );

  const renderResolution = () => (
    <div className="space-y-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-green-900 mb-4">Resolution Actions</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Resolution Action</label>
            <select
              value={resolution.action}
              onChange={(e) => setResolution({ ...resolution, action: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select action</option>
              <option value="no_action">No Action Required</option>
              <option value="warning">Warning to Technician</option>
              <option value="partial_refund">Partial Refund</option>
              <option value="full_refund">Full Refund</option>
              <option value="suspend_technician">Suspend Technician</option>
              <option value="terminate_technician">Terminate Technician</option>
            </select>
          </div>

          {(resolution.action === 'partial_refund' || resolution.action === 'full_refund') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Refund Amount (LKR)</label>
              <input
                type="number"
                value={resolution.refundAmount}
                onChange={(e) => setResolution({ ...resolution, refundAmount: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                max={complaint.service.price}
              />
              <p className="text-sm text-gray-500 mt-1">
                Maximum refund: LKR {complaint.service.price.toLocaleString()}
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Technician Action</label>
            <select
              value={resolution.technicianAction}
              onChange={(e) => setResolution({ ...resolution, technicianAction: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select technician action</option>
              <option value="none">No Action</option>
              <option value="warning">Formal Warning</option>
              <option value="training">Additional Training Required</option>
              <option value="probation">Place on Probation</option>
              <option value="suspension">Temporary Suspension</option>
              <option value="termination">Account Termination</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Resolution Notes</label>
            <textarea
              value={resolution.notes}
              onChange={(e) => setResolution({ ...resolution, notes: e.target.value })}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Explain the resolution decision and any follow-up actions..."
            />
          </div>
        </div>
      </div>

      {/* Resolution Summary */}
      {resolution.action && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Resolution Summary</h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-medium">Action:</span> {resolution.action.replace('_', ' ').toUpperCase()}</p>
            {resolution.refundAmount > 0 && (
              <p><span className="font-medium">Refund Amount:</span> LKR {resolution.refundAmount.toLocaleString()}</p>
            )}
            {resolution.technicianAction && (
              <p><span className="font-medium">Technician Action:</span> {resolution.technicianAction.replace('_', ' ').toUpperCase()}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Complaint Investigation</h2>
            <p className="text-gray-600">Case #{complaint.id} - {complaint.complaint.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'details' && renderDetails()}
          {activeTab === 'service' && renderService()}
          {activeTab === 'evidence' && renderEvidence()}
          {activeTab === 'resolution' && renderResolution()}
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          {activeTab === 'resolution' && resolution.action && (
            <button
              onClick={handleSubmitResolution}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Submit Resolution
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintModal;