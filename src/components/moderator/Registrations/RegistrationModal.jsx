import React, { useState } from 'react';
import { 
  X, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Download,
  User,
  Phone,
  MapPin,
  Award,
  FileText,
  Camera,
  Star,
  AlertTriangle
} from 'lucide-react';

const RegistrationModal = ({ registration, onClose, onApprove, onReject, getDocumentUrl, loading }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [decision, setDecision] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [badgeType, setBadgeType] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'verification', label: 'Verification', icon: CheckCircle },
    { id: 'decision', label: 'Decision', icon: Award }
  ];

  const handleSubmitDecision = async () => {
    if (!decision) return;
    
    setSubmitting(true);
    try {
      if (decision === 'approve') {
        await onApprove(registration.id, badgeType);
      } else if (decision === 'reject') {
        await onReject(registration.id, rejectionReason);
      }
      onClose();
    } catch (error) {
      console.error('Error submitting decision:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewDocument = async (documentType) => {
    try {
      if (getDocumentUrl) {
        const url = await getDocumentUrl(registration.id, documentType);
        window.open(url, '_blank');
      }
    } catch (error) {
      console.error('Error viewing document:', error);
      alert('Failed to load document');
    }
  };

  const getVerificationIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'failed': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <AlertTriangle className="w-5 h-5 text-gray-400" />;
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Personal Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <p className="mt-1 text-sm text-gray-900">{registration.name || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="mt-1 text-sm text-gray-900">{registration.email || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <p className="mt-1 text-sm text-gray-900">{registration.phone || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <p className="mt-1 text-sm text-gray-900">{registration.location || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Professional Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Profession</label>
            <p className="mt-1 text-sm text-gray-900">{registration.profession || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Experience</label>
            <p className="mt-1 text-sm text-gray-900">{registration.experience || 'N/A'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Specializations</label>
            <div className="mt-1 flex flex-wrap gap-2">
              {(registration.specializations || []).map((spec, index) => (
                <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                  {spec}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Notes</label>
            <p className="mt-1 text-sm text-gray-900">{registration.notes || 'No notes provided'}</p>
          </div>
        </div>
      </div>

      {/* Application Type */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Type</h3>
        <div className="flex items-center space-x-3">
          <Award className="w-6 h-6 text-blue-600" />
          <div>
            <p className="font-medium text-blue-900">
              {registration.type === 'professional' ? 'Verified Professional' :
               registration.type === 'experience' ? 'Verified by Experience' : 'On Probation'}
            </p>
            <p className="text-sm text-blue-700">
              {registration.type === 'professional' ? 'Has formal certification/license' :
               registration.type === 'experience' ? 'Experience-based verification' : 'Limited approval pending reviews'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* NIC Document */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-900">National ID Card</h4>
            <div className="flex items-center space-x-2">
              {registration.documents?.nic?.uploaded ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
          {registration.documents?.nic?.uploaded ? (
            <div className="space-y-2">
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">NIC_front.jpg</p>
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleViewDocument('nic')}
                  className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                >
                  <Eye className="w-4 h-4 inline mr-1" />
                  View
                </button>
                <button 
                  onClick={() => handleViewDocument('nic')}
                  className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                >
                  <Download className="w-4 h-4 inline mr-1" />
                  Download
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-red-600">Not uploaded</p>
          )}
        </div>

        {/* Photo */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-gray-900">Profile Photo</h4>
            <div className="flex items-center space-x-2">
              {registration.documents?.photo?.uploaded ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
          {registration.documents?.photo?.uploaded ? (
            <div className="space-y-2">
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">profile_photo.jpg</p>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700">
                  <Eye className="w-4 h-4 inline mr-1" />
                  View
                </button>
                <button className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700">
                  <Download className="w-4 h-4 inline mr-1" />
                  Download
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-red-600">Not uploaded</p>
          )}
        </div>

        {/* Certificate */}
        {registration.type === 'professional' && (
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Professional Certificate</h4>
              <div className="flex items-center space-x-2">
                {registration.documents?.certificate?.uploaded ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            </div>
            {registration.documents?.certificate?.uploaded ? (
              <div className="space-y-2">
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <Award className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">certificate.pdf</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewDocument('certificate')}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                  >
                    <Eye className="w-4 h-4 inline mr-1" />
                    View
                  </button>
                  <button 
                    onClick={() => handleViewDocument('certificate')}
                    className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                  >
                    <Download className="w-4 h-4 inline mr-1" />
                    Download
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-red-600">Not uploaded</p>
            )}
          </div>
        )}

        {/* Work Samples */}
        {registration.type === 'experience' && (
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Work Samples</h4>
              <div className="flex items-center space-x-2">
                {registration.documents?.workSamples?.uploaded ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            </div>
            {registration.documents?.workSamples?.uploaded ? (
              <div className="space-y-2">
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">3 work photos</p>
                </div>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700">
                    <Eye className="w-4 h-4 inline mr-1" />
                    View All
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-red-600">Not uploaded</p>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const renderVerification = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Verification Checklist</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getVerificationIcon(registration.verificationStatus?.identity || 'pending')}
                <span className="text-sm font-medium text-gray-900">Identity Verification</span>
              </div>
              <span className="text-xs text-gray-500">NIC + Photo Match</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getVerificationIcon(registration.verificationStatus?.phone || 'pending')}
                <span className="text-sm font-medium text-gray-900">Phone Verification</span>
              </div>
              <span className="text-xs text-gray-500">OTP Verified</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getVerificationIcon(registration.verificationStatus?.skills || 'pending')}
                <span className="text-sm font-medium text-gray-900">Skills Verification</span>
              </div>
              <span className="text-xs text-gray-500">
                {registration.type === 'professional' ? 'Certificate' : 'Work Samples'}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getVerificationIcon(registration.verificationStatus?.background || 'pending')}
                <span className="text-sm font-medium text-gray-900">Background Check</span>
              </div>
              <span className="text-xs text-gray-500">Manual Review</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Verification Notes</h3>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-900">Review Required</h4>
                <p className="text-sm text-yellow-700 mt-1">
                  Please verify all documents and complete the background check before making a decision.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Verification Notes</label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Add any notes about the verification process..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderDecision = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Make Decision</h3>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="decision"
                value="approve"
                checked={decision === 'approve'}
                onChange={(e) => setDecision(e.target.value)}
                className="text-green-600 focus:ring-green-500"
              />
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900">Approve Application</span>
              </div>
            </label>

            <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="decision"
                value="reject"
                checked={decision === 'reject'}
                onChange={(e) => setDecision(e.target.value)}
                className="text-red-600 focus:ring-red-500"
              />
              <div className="flex items-center space-x-2">
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="font-medium text-gray-900">Reject Application</span>
              </div>
            </label>
          </div>

          {decision === 'approve' && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Badge Type</label>
              <select
                value={badgeType}
                onChange={(e) => setBadgeType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select badge type</option>
                <option value="professional">Verified Professional</option>
                <option value="experience">Verified by Experience</option>
                <option value="probation">On Probation</option>
              </select>
            </div>
          )}

          {decision === 'reject' && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">Rejection Reason</label>
              <select
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select reason</option>
                <option value="incomplete_documents">Incomplete Documents</option>
                <option value="invalid_credentials">Invalid Credentials</option>
                <option value="failed_verification">Failed Verification</option>
                <option value="insufficient_experience">Insufficient Experience</option>
                <option value="other">Other</option>
              </select>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Badge Information</h3>
          
          <div className="space-y-3">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Verified Professional</span>
              </div>
              <p className="text-sm text-green-700">For technicians with formal certification or license</p>
            </div>

            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-900">Verified by Experience</span>
              </div>
              <p className="text-sm text-purple-700">For experienced technicians without formal certification</p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-yellow-900">On Probation</span>
              </div>
              <p className="text-sm text-yellow-700">Limited approval with 3 jobs maximum until review</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Review Registration</h2>
            <p className="text-gray-600">{registration.name || 'Unknown'} - {registration.profession || 'N/A'}</p>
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
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'documents' && renderDocuments()}
          {activeTab === 'verification' && renderVerification()}
          {activeTab === 'decision' && renderDecision()}
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          {activeTab === 'decision' && decision && (
            <button
              onClick={handleSubmitDecision}
              disabled={
                submitting ||
                (decision === 'approve' && !badgeType) ||
                (decision === 'reject' && !rejectionReason)
              }
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {submitting && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              )}
              {submitting 
                ? 'Processing...' 
                : decision === 'approve' 
                  ? 'Approve Application' 
                  : 'Reject Application'
              }
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;