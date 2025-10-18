import React, { useState, useEffect } from 'react';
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
import InterviewCompletionModal from './InterviewCompletionModal';

const RegistrationModal = ({ registration, onClose, onApprove, onReject, getDocumentUrl, loading }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [decision, setDecision] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [badgeType, setBadgeType] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showInterviewScheduler, setShowInterviewScheduler] = useState(false);
  
  // Interview-related state
  const [interviews, setInterviews] = useState([]);
  const [loadingInterviews, setLoadingInterviews] = useState(false);
  const [hasPendingInterview, setHasPendingInterview] = useState(false);
  const [hasAnyInterview, setHasAnyInterview] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  
  // Check if registration has already been decided
  const isDecisionMade = registration.status === 'approved' || registration.status === 'rejected';
  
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

  // Fetch interview data when modal opens
  useEffect(() => {
    if (registration?.id) {
      fetchInterviewData();
    }
  }, [registration?.id]);

  const fetchInterviewData = async () => {
    setLoadingInterviews(true);
    try {
      const response = await fetch(`/api/moderators/interviews/registration/${registration.id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const responseText = await response.text();
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('JSON parse error in fetchInterviewData:', parseError);
        throw new Error(`Invalid JSON response: ${responseText}`);
      }
      
      if (data.success) {
        setInterviews(data.data || []);
        // Check if there are any pending interviews (scheduled/rescheduled)
        const pendingInterview = data.data?.find(interview => 
          interview.status === 'scheduled' || interview.status === 'rescheduled'
        );
        setHasPendingInterview(!!pendingInterview);
        
        // Check if there are any interviews at all
        const hasInterviews = data.data && data.data.length > 0;
        setHasAnyInterview(hasInterviews);
      } else {
        console.error('Failed to fetch interview data:', data.error);
      }
    } catch (error) {
      console.error('Error fetching interview data:', error);
    } finally {
      setLoadingInterviews(false);
    }
  };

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

  const handleScheduleInterview = async (interviewData) => {
    try {
      const response = await fetch('/api/moderators/interviews/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(interviewData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const responseText = await response.text();
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        throw new Error(`Invalid JSON response: ${responseText}`);
      }
      
      if (data.success) {
        setShowInterviewScheduler(false);
        
        // Refresh interview data
        await fetchInterviewData();
        
        // Show success message
        alert(`Interview scheduled successfully for ${interviewData.date} at ${interviewData.timeSlot}`);
      } else {
        throw new Error(data.error || 'Failed to schedule interview');
      }
    } catch (error) {
      console.error('Error scheduling interview:', error);
      alert(`Failed to schedule interview: ${error.message}`);
    }
  };

  const handleCompleteInterview = async (interviewId, interview) => {
    // Show the completion modal instead of using prompts
    setSelectedInterview(interview);
    setShowCompletionModal(true);
  };

  const handleCompleteInterviewSubmit = async (interviewId, completionData) => {
    try {
      const updateData = {
        status: 'completed',
        interviewOutcome: completionData.outcome,
        interviewNotes: completionData.notes
      };

      const response = await fetch(`/api/moderators/interviews/${interviewId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updateData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Refresh interview data
      await fetchInterviewData();
      
      alert(`Interview marked as completed with outcome: ${completionData.outcome}`);
      
    } catch (error) {
      console.error('Error completing interview:', error);
      alert(`Failed to complete interview: ${error.message}`);
      throw error; // Re-throw to handle in modal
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
            disabled={hasAnyInterview}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title={hasAnyInterview ? 'Interview already exists for this registration' : ''}
          >
            <Calendar className="w-4 h-4" />
            <span>{hasAnyInterview ? 'Interview Exists' : 'Schedule Interview'}</span>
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

      {/* Existing Interviews Section */}
      {loadingInterviews ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600 mr-2"></div>
            <span className="text-gray-600">Loading interview information...</span>
          </div>
        </div>
      ) : interviews.length > 0 ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Calendar className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-blue-900">Scheduled Interviews</h3>
              <p className="text-sm text-blue-700">Interview details and status for this registration</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {interviews.map((interview, index) => (
              <div key={interview.id || index} className="bg-white border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {interview.type === 'online' ? (
                      <Video className="w-5 h-5 text-blue-600" />
                    ) : (
                      <MapPin className="w-5 h-5 text-green-600" />
                    )}
                    <div>
                      <h4 className="font-medium text-gray-900 capitalize">{interview.type} Interview</h4>
                      <p className="text-sm text-gray-600">
                        {new Date(interview.date).toLocaleDateString()} at {interview.timeSlot}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    interview.status === 'completed' 
                      ? 'bg-green-100 text-green-800'
                      : interview.status === 'cancelled'
                      ? 'bg-red-100 text-red-800'
                      : interview.status === 'scheduled' || interview.status === 'rescheduled'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <span className="ml-2 text-gray-900">{interview.duration} minutes</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Interviewer:</span>
                    <span className="ml-2 text-gray-900">{interview.interviewerName}</span>
                  </div>
                  {interview.type === 'online' && interview.platform && (
                    <div>
                      <span className="text-gray-600">Platform:</span>
                      <span className="ml-2 text-gray-900 capitalize">{interview.platform}</span>
                    </div>
                  )}
                  {interview.type === 'physical' && interview.physicalLocation && (
                    <div className="md:col-span-2">
                      <span className="text-gray-600">Location:</span>
                      <span className="ml-2 text-gray-900">{interview.physicalLocation}</span>
                    </div>
                  )}
                </div>
                
                {interview.notes && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span className="text-gray-600 text-sm">Notes:</span>
                    <p className="text-gray-900 text-sm mt-1">{interview.notes}</p>
                  </div>
                )}
                
                {interview.status === 'completed' && interview.interviewNotes && (
                  <div className="mt-3 pt-3 border-t border-green-200 bg-green-50 rounded p-3">
                    <span className="text-green-700 text-sm font-medium">Interview Outcome:</span>
                    <p className="text-green-800 text-sm mt-1">{interview.interviewNotes}</p>
                    {interview.interviewOutcome && (
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full mt-2 ${
                        interview.interviewOutcome === 'passed'
                          ? 'bg-green-100 text-green-800'
                          : interview.interviewOutcome === 'failed'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {interview.interviewOutcome.charAt(0).toUpperCase() + interview.interviewOutcome.slice(1)}
                      </span>
                    )}
                  </div>
                )}
                
                {(interview.status === 'scheduled' || interview.status === 'rescheduled') && (
                  <div className="mt-3 pt-3 border-t border-yellow-200 bg-yellow-50 rounded p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        <span className="text-yellow-800 text-sm font-medium">
                          Interview must be completed before making a final decision
                        </span>
                      </div>
                      <button
                        onClick={() => handleCompleteInterview(interview.id, interview)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Mark as Completed
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : null}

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
      {/* Decision Already Made Warning */}
      {isDecisionMade && (
        <div className={`border border-gray-200 rounded-lg p-4 ${
          registration.status === 'approved' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
        }`}>
          <div className="flex items-center space-x-3">
            {registration.status === 'approved' ? (
              <CheckCircle className="w-6 h-6 text-green-600" />
            ) : (
              <XCircle className="w-6 h-6 text-red-600" />
            )}
            <div>
              <h3 className={`text-lg font-semibold ${
                registration.status === 'approved' ? 'text-green-900' : 'text-red-900'
              }`}>
                Registration {registration.status === 'approved' ? 'Approved' : 'Rejected'}
              </h3>
              <p className={`text-sm ${
                registration.status === 'approved' ? 'text-green-700' : 'text-red-700'
              }`}>
                This registration has already been {registration.status}. No further decisions can be made.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Interview Blocking Warning */}
      {!isDecisionMade && hasPendingInterview && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-900">Interview in Progress</h3>
              <p className="text-sm text-yellow-700">
                This registration has a scheduled interview that must be completed before making a final decision.
                Please complete or cancel the interview in the Verification tab first.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Make Decision</h3>
          
          <div className="space-y-3">
            <label className={`flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 ${
              hasPendingInterview || isDecisionMade ? 'opacity-50 cursor-not-allowed' : ''
            }`}>
              <input
                type="radio"
                name="decision"
                value="approve"
                checked={decision === 'approve'}
                onChange={(e) => setDecision(e.target.value)}
                disabled={hasPendingInterview || isDecisionMade}
                className="text-green-600 focus:ring-green-500"
              />
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-gray-900">Approve Application</span>
              </div>
            </label>

            <label className={`flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 ${
              hasPendingInterview || isDecisionMade ? 'opacity-50 cursor-not-allowed' : ''
            }`}>
              <input
                type="radio"
                name="decision"
                value="reject"
                checked={decision === 'reject'}
                onChange={(e) => setDecision(e.target.value)}
                disabled={hasPendingInterview || isDecisionMade}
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
                disabled={isDecisionMade}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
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
                disabled={isDecisionMade}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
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
          {activeTab === 'decision' && decision && !isDecisionMade && (
            <button
              onClick={handleSubmitDecision}
              disabled={
                submitting ||
                hasPendingInterview ||
                isDecisionMade ||
                (decision === 'approve' && !badgeType) ||
                (decision === 'reject' && !rejectionReason)
              }
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              title={
                isDecisionMade 
                  ? 'Decision has already been made'
                  : hasPendingInterview 
                  ? 'Complete pending interview before making decision' 
                  : ''
              }
            >
              {submitting && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              )}
              {hasPendingInterview 
                ? 'Interview Pending'
                : submitting 
                ? 'Processing...' 
                : decision === 'approve' 
                  ? 'Approve Application' 
                  : 'Reject Application'
              }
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

      {/* Interview Completion Modal */}
      {showCompletionModal && selectedInterview && (
        <InterviewCompletionModal
          interview={selectedInterview}
          onComplete={handleCompleteInterviewSubmit}
          onClose={() => {
            setShowCompletionModal(false);
            setSelectedInterview(null);
          }}
        />
      )}
    </div>
  );
};

export default RegistrationModal;