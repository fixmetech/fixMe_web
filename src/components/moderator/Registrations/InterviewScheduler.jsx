import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  MapPin, 
  User, 
  Phone, 
  Mail,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  Copy,
  Send,
  X
} from 'lucide-react';

const InterviewScheduler = ({ registration, onSchedule, onClose }) => {
  const [interviewType, setInterviewType] = useState('online');
  const [formData, setFormData] = useState({
    date: '',
    timeSlot: '',
    platform: 'zoom',
    meetingLink: '',
    physicalLocation: '',
    notes: '',
    duration: 30,
    reminderEnabled: true,
    interviewerName: 'Sarah Wilson',
    interviewerEmail: 'moderator@fixme.com'
  });

  const [linkGenerated, setLinkGenerated] = useState(false);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const platforms = [
    { id: 'zoom', name: 'Zoom', icon: '📹' },
    { id: 'teams', name: 'Microsoft Teams', icon: '💼' },
    { id: 'meet', name: 'Google Meet', icon: '🎥' },
    { id: 'skype', name: 'Skype', icon: '📞' },
    { id: 'whatsapp', name: 'WhatsApp Video', icon: '💬' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const generateMeetingLink = () => {
    const meetingId = Math.random().toString(36).substring(2, 15);
    let link = '';
    
    switch (formData.platform) {
      case 'zoom':
        link = `https://zoom.us/j/${meetingId}`;
        break;
      case 'teams':
        link = `https://teams.microsoft.com/l/meetup-join/${meetingId}`;
        break;
      case 'meet':
        link = `https://meet.google.com/${meetingId}`;
        break;
      case 'skype':
        link = `https://join.skype.com/meet/${meetingId}`;
        break;
      case 'whatsapp':
        link = `https://wa.me/${registration.phone}`;
        break;
      default:
        link = `https://meet.example.com/${meetingId}`;
    }

    setFormData(prev => ({ ...prev, meetingLink: link }));
    setLinkGenerated(true);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const interviewData = {
      type: interviewType,
      ...formData,
      registrationId: registration.id,
      technicianName: registration.name,
      technicianEmail: registration.email,
      technicianPhone: registration.phone,
      scheduledAt: new Date().toISOString(),
      status: 'scheduled'
    };

    onSchedule(interviewData);
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Schedule Interview</h2>
            <p className="text-gray-600">
              Schedule an interview with {registration.name} for verification
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Applicant Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Applicant Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-blue-600" />
                <span className="text-blue-800">{registration.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span className="text-blue-800">{registration.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-600" />
                <span className="text-blue-800">{registration.phone}</span>
              </div>
            </div>
          </div>

          {/* Interview Type Selection */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Interview Type</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                interviewType === 'online' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="interviewType"
                  value="online"
                  checked={interviewType === 'online'}
                  onChange={(e) => setInterviewType(e.target.value)}
                  className="sr-only"
                />
                <div className="flex items-center space-x-3">
                  <Video className="w-6 h-6 text-purple-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">Online Interview</h4>
                    <p className="text-sm text-gray-600">Video call via preferred platform</p>
                  </div>
                </div>
                <div className={`ml-auto w-4 h-4 rounded-full border-2 ${
                  interviewType === 'online' ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
                }`}>
                  {interviewType === 'online' && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                  )}
                </div>
              </label>

              <label className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                interviewType === 'physical' ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
                <input
                  type="radio"
                  name="interviewType"
                  value="physical"
                  checked={interviewType === 'physical'}
                  onChange={(e) => setInterviewType(e.target.value)}
                  className="sr-only"
                />
                <div className="flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-purple-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">Physical Interview</h4>
                    <p className="text-sm text-gray-600">In-person meeting at office</p>
                  </div>
                </div>
                <div className={`ml-auto w-4 h-4 rounded-full border-2 ${
                  interviewType === 'physical' ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
                }`}>
                  {interviewType === 'physical' && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* Date and Time Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Interview Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                min={getMinDate()}
                max={getMaxDate()}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Time Slot *
              </label>
              <select
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              >
                <option value="">Select time</option>
                {timeSlots.map(time => (
                  <option key={time} value={time}>
                    {new Date(`2000-01-01T${time}`).toLocaleTimeString([], {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true
                    })}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Duration (minutes)
              </label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value={15}>15 minutes</option>
                <option value={30}>30 minutes</option>
                <option value={45}>45 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
            </div>
          </div>

          {/* Online Interview Settings */}
          {interviewType === 'online' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Online Interview Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Platform *
                  </label>
                  <select
                    name="platform"
                    value={formData.platform}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {platforms.map(platform => (
                      <option key={platform.id} value={platform.id}>
                        {platform.icon} {platform.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meeting Link
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="url"
                      name="meetingLink"
                      value={formData.meetingLink}
                      onChange={handleInputChange}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Meeting link will be generated"
                    />
                    <button
                      type="button"
                      onClick={generateMeetingLink}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Generate
                    </button>
                  </div>
                  {linkGenerated && (
                    <div className="mt-2 flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-700">Link generated successfully</span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(formData.meetingLink)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900">Online Interview Guidelines</h4>
                    <ul className="text-sm text-yellow-800 mt-2 space-y-1">
                      <li>• Ensure stable internet connection</li>
                      <li>• Test audio and video before the interview</li>
                      <li>• Have backup contact method ready</li>
                      <li>• Record the session for verification purposes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Physical Interview Settings */}
          {interviewType === 'physical' && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-orange-900 mb-4">Physical Interview Settings</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Interview Location *
                </label>
                <textarea
                  name="physicalLocation"
                  value={formData.physicalLocation}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter complete address with landmarks..."
                  required={interviewType === 'physical'}
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Physical Interview Guidelines</h4>
                    <ul className="text-sm text-blue-800 mt-2 space-y-1">
                      <li>• Bring original documents for verification</li>
                      <li>• Arrive 15 minutes early</li>
                      <li>• Valid ID required for entry</li>
                      <li>• Parking available on-site</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Interview Notes */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Interview Notes & Agenda
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="Add specific topics to discuss, documents to verify, or concerns to address..."
            />
          </div>

          {/* Interviewer Information */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Interviewer Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interviewer Name
                </label>
                <input
                  type="text"
                  name="interviewerName"
                  value={formData.interviewerName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interviewer Email
                </label>
                <input
                  type="email"
                  name="interviewerEmail"
                  value={formData.interviewerEmail}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Reminder Settings */}
          <div className="mb-6">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="reminderEnabled"
                checked={formData.reminderEnabled}
                onChange={handleInputChange}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
              />
              <span className="text-sm font-medium text-gray-700">
                Send reminder notifications to technician (24 hours and 1 hour before)
              </span>
            </label>
          </div>

          {/* Interview Summary */}
          {formData.date && formData.timeSlot && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-purple-900 mb-3">Interview Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p><span className="font-medium">Type:</span> {interviewType === 'online' ? 'Online Interview' : 'Physical Interview'}</p>
                  <p><span className="font-medium">Date:</span> {new Date(formData.date).toLocaleDateString()}</p>
                  <p><span className="font-medium">Time:</span> {new Date(`2000-01-01T${formData.timeSlot}`).toLocaleTimeString([], {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  })}</p>
                  <p><span className="font-medium">Duration:</span> {formData.duration} minutes</p>
                </div>
                <div>
                  {interviewType === 'online' ? (
                    <>
                      <p><span className="font-medium">Platform:</span> {platforms.find(p => p.id === formData.platform)?.name}</p>
                      {formData.meetingLink && (
                        <p><span className="font-medium">Link:</span> 
                          <a href={formData.meetingLink} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:text-purple-700 ml-1">
                            Join Meeting
                          </a>
                        </p>
                      )}
                    </>
                  ) : (
                    <p><span className="font-medium">Location:</span> {formData.physicalLocation || 'To be specified'}</p>
                  )}
                  <p><span className="font-medium">Interviewer:</span> {formData.interviewerName}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.date || !formData.timeSlot || (interviewType === 'physical' && !formData.physicalLocation)}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              <Send className="w-4 h-4 mr-2" />
              Schedule Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewScheduler;