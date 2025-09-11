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
  AlertTriangle,
  Calendar,
  Video
} from 'lucide-react';
import InterviewScheduler from './InterviewScheduler';

const RegistrationModal = ({ registration, onClose, onApprove, onReject, getDocumentUrl, loading }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [decision, setDecision] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [badgeType, setBadgeType] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showInterviewScheduler, setShowInterviewScheduler] = useState(false);
  
  // Verification status state
  const [verificationStatus, setVerificationStatus] = useState({
    identity: registration.verificationStatus?.identity || 'pending',
    phone: registration.verificationStatus?.phone || 'pending',
    skills: registration.verificationStatus?.skills || 'pending',
    background: registration.verificationStatus?.background || 'pending',
  });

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

  const handleScheduleInterview = (interviewData) => {
    console.log('Scheduling interview:', interviewData);
    // Here you would typically send the interview data to your backend
    // For now, we'll just log it and close the scheduler
    setShowInterviewScheduler(false);
    
    // You could show a success message here
    alert(`Interview scheduled successfully for ${interviewData.date} at ${interviewData.timeSlot}`);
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

  const toggleVerificationStatus = (type) => {
    setVerificationStatus(prev => ({
      ...prev,
      [type]: prev[type] === 'verified' ? 'pending' : 'verified'
    }));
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
            <p className="mt-1 text-sm text-gray-900">{registration.address || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Gender</label>
            <p className="mt-1 text-sm text-gray-900">{registration.gender || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">NIC no</label>
            <p className="mt-1 text-sm text-gray-900">{registration.nicNumber || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Professional Information */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Profession</label>
            <p className="mt-1 text-sm text-gray-900">{registration.serviceCategory || 'N/A'}</p>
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
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <p className="mt-1 text-sm text-gray-900">{registration.serviceDescription || 'No notes provided'}</p>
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
    <div className="space-y-8">
      {/* Basic Documents Section */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FileText className="w-5 h-5 mr-2 text-blue-600" />
          Basic Documents
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* National ID Front */}
          <div className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">National ID (Front)</h4>
              <div className="flex items-center space-x-2">
                {registration.idProofUrl ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            </div>
            {registration.idProofUrl ? (
              <div className="space-y-2">
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">ID Proof Front</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => window.open(registration.idProofUrl, '_blank')}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                  >
                    <Eye className="w-4 h-4 inline mr-1" />
                    View
                  </button>
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = registration.idProofUrl;
                      link.download = 'id_proof_front';
                      link.click();
                    }}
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

          {/* National ID Back */}
          <div className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">National ID (Back)</h4>
              <div className="flex items-center space-x-2">
                {registration.idProofBackUrl ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            </div>
            {registration.idProofBackUrl ? (
              <div className="space-y-2">
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">ID Proof Back</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => window.open(registration.idProofBackUrl, '_blank')}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                  >
                    <Eye className="w-4 h-4 inline mr-1" />
                    View
                  </button>
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = registration.idProofBackUrl;
                      link.download = 'id_proof_back';
                      link.click();
                    }}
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

          {/* Profile Photo */}
          <div className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Profile Photo</h4>
              <div className="flex items-center space-x-2">
                {registration.profilePictureUrl ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </div>
            </div>
            {registration.profilePictureUrl ? (
              <div className="space-y-2">
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Profile Photo</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => window.open(registration.profilePictureUrl, '_blank')}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                  >
                    <Eye className="w-4 h-4 inline mr-1" />
                    View
                  </button>
                  <button 
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = registration.profilePictureUrl;
                      link.download = 'profile_photo';
                      link.click();
                    }}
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
        </div>
      </div>

      {/* Verification Documents Section */}
      <div className="bg-green-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Award className="w-5 h-5 mr-2 text-green-600" />
          Verification Documents
          <span className="ml-2 text-sm font-normal text-gray-600">
            ({registration.verificationType || 'Type not specified'})
          </span>
        </h3>

        {/* Certificates Section */}
        {registration.verificationDocuments?.certificates && registration.verificationDocuments.certificates.length > 0 && (
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Professional Certificates</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {registration.verificationDocuments.certificates.map((cert, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="bg-gray-100 rounded-lg p-4 text-center mb-3">
                    <Award className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Certificate {index + 1}</p>
                    {cert.originalName && (
                      <p className="text-xs text-gray-500 truncate">{cert.originalName}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => window.open(cert.url, '_blank')}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </button>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = cert.url;
                        link.download = cert.originalName || `certificate_${index + 1}`;
                        link.click();
                      }}
                      className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                    >
                      <Download className="w-4 h-4 inline mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Work Photos Section */}
        {registration.verificationDocuments?.workPhotos && registration.verificationDocuments.workPhotos.length > 0 && (
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Work Photos</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {registration.verificationDocuments.workPhotos.map((photo, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="bg-gray-100 rounded-lg p-4 text-center mb-3">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Work Photo {index + 1}</p>
                    {photo.originalName && (
                      <p className="text-xs text-gray-500 truncate">{photo.originalName}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => window.open(photo.url, '_blank')}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </button>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = photo.url;
                        link.download = photo.originalName || `work_photo_${index + 1}`;
                        link.click();
                      }}
                      className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                    >
                      <Download className="w-4 h-4 inline mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendation Letters Section */}
        {registration.verificationDocuments?.recommendationLetters && registration.verificationDocuments.recommendationLetters.length > 0 && (
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Recommendation Letters</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {registration.verificationDocuments.recommendationLetters.map((letter, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="bg-gray-100 rounded-lg p-4 text-center mb-3">
                    <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Recommendation {index + 1}</p>
                    {letter.originalName && (
                      <p className="text-xs text-gray-500 truncate">{letter.originalName}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => window.open(letter.url, '_blank')}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </button>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = letter.url;
                        link.download = letter.originalName || `recommendation_${index + 1}`;
                        link.click();
                      }}
                      className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                    >
                      <Download className="w-4 h-4 inline mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Reviews Section */}
        {registration.verificationDocuments?.clientReviews && registration.verificationDocuments.clientReviews.length > 0 && (
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Client Reviews</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {registration.verificationDocuments.clientReviews.map((review, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="bg-gray-100 rounded-lg p-4 text-center mb-3">
                    <Star className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Client Review {index + 1}</p>
                    {review.originalName && (
                      <p className="text-xs text-gray-500 truncate">{review.originalName}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => window.open(review.url, '_blank')}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </button>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = review.url;
                        link.download = review.originalName || `client_review_${index + 1}`;
                        link.click();
                      }}
                      className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                    >
                      <Download className="w-4 h-4 inline mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Application Reason Section for Newbie Applications */}
        {registration.verificationDocuments?.applicationReason && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-yellow-600" />
              Application Reason (Newbie Application)
            </h4>
            <p className="text-sm text-gray-700">{registration.verificationDocuments.applicationReason}</p>
          </div>
        )}

        {/* Legacy Certificate Support */}
        {registration.certificateUrls && registration.certificateUrls.length > 0 && (
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Legacy Certificates</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {registration.certificateUrls.map((cert, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 bg-white">
                  <div className="bg-gray-100 rounded-lg p-4 text-center mb-3">
                    <Award className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Certificate {index + 1}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => window.open(cert.url || cert, '_blank')}
                      className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700"
                    >
                      <Eye className="w-4 h-4 inline mr-1" />
                      View
                    </button>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = cert.url || cert;
                        link.download = `certificate_${index + 1}`;
                        link.click();
                      }}
                      className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700"
                    >
                      <Download className="w-4 h-4 inline mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Verification Documents Message */}
        {(!registration.verificationDocuments || 
          (!registration.verificationDocuments.certificates?.length &&
           !registration.verificationDocuments.workPhotos?.length &&
           !registration.verificationDocuments.recommendationLetters?.length &&
           !registration.verificationDocuments.clientReviews?.length)) &&
         (!registration.certificateUrls || !registration.certificateUrls.length) && (
          <div className="text-center py-8">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No verification documents uploaded</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderVerification = () => (
    <div className="space-y-6">
      {/* Interview Scheduling Section */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Video className="w-6 h-6 text-orange-600" />
            <div>
              <h3 className="text-lg font-semibold text-orange-900">Interview Verification</h3>
              <p className="text-sm text-orange-700">Schedule an interview if documents require additional verification</p>
            </div>
          </div>
          <button
            onClick={() => setShowInterviewScheduler(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule Interview</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 border border-orange-200">
            <div className="flex items-center space-x-2 mb-2">
              <Video className="w-5 h-5 text-orange-600" />
              <h4 className="font-medium text-orange-900">Online Interview</h4>
            </div>
            <p className="text-sm text-orange-700">
              Conduct video interview to verify identity, skills, and documents in real-time
            </p>
            <ul className="text-xs text-orange-600 mt-2 space-y-1">
              <li>• Document verification via screen share</li>
              <li>• Skills assessment questions</li>
              <li>• Identity confirmation</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg p-4 border border-orange-200">
            <div className="flex items-center space-x-2 mb-2">
              <MapPin className="w-5 h-5 text-orange-600" />
              <h4 className="font-medium text-orange-900">Physical Interview</h4>
            </div>
            <p className="text-sm text-orange-700">
              In-person meeting for thorough document inspection and practical assessment
            </p>
            <ul className="text-xs text-orange-600 mt-2 space-y-1">
              <li>• Original document inspection</li>
              <li>• Hands-on skills demonstration</li>
              <li>• Background verification</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Verification Checklist</h3>
          
          <div className="space-y-3">
            <div 
              onClick={() => toggleVerificationStatus('identity')}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {getVerificationIcon(verificationStatus.identity)}
                <span className="text-sm font-medium text-gray-900">Identity Verification</span>
              </div>
              <span className="text-xs text-gray-500">NIC + Photo Match</span>
            </div>

            <div 
              onClick={() => toggleVerificationStatus('phone')}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {getVerificationIcon(verificationStatus.phone)}
                <span className="text-sm font-medium text-gray-900">Phone Verification</span>
              </div>
              <span className="text-xs text-gray-500">OTP Verified</span>
            </div>

            <div 
              onClick={() => toggleVerificationStatus('skills')}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {getVerificationIcon(verificationStatus.skills)}
                <span className="text-sm font-medium text-gray-900">Skills Verification</span>
              </div>
              <span className="text-xs text-gray-500">
                {registration.type === 'professional' ? 'Certificate' : 'Work Samples'}
              </span>
            </div>

            <div 
              onClick={() => toggleVerificationStatus('background')}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {getVerificationIcon(verificationStatus.background)}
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
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Review Registration</h2>
            <p className="text-gray-600">{registration.name || 'Unknown'} - {registration.serviceCategory || 'N/A'}</p>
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
          {activeTab === 'verification' && (
            <button
              onClick={() => setShowInterviewScheduler(true)}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Interview
            </button>
          )}
        </div>
      </div>

      {/* Interview Scheduler Modal */}
      {showInterviewScheduler && (
        <InterviewScheduler
          registration={registration}
          onSchedule={handleScheduleInterview}
          onClose={() => setShowInterviewScheduler(false)}
        />
      )}
    </div>
  );
};

export default RegistrationModal;