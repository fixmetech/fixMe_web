import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  X,
  AlertTriangle,
  MessageSquare
} from 'lucide-react';

const InterviewCompletionModal = ({ interview, onComplete, onClose }) => {
  const [formData, setFormData] = useState({
    outcome: 'passed',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.notes.trim()) {
      alert('Please provide interview notes');
      return;
    }

    setIsSubmitting(true);
    try {
      await onComplete(interview.id, formData);
      onClose();
    } catch (error) {
      console.error('Error completing interview:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getOutcomeIcon = (outcome) => {
    switch (outcome) {
      case 'passed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getOutcomeColor = (outcome) => {
    switch (outcome) {
      case 'passed':
        return 'border-green-500 bg-green-50';
      case 'failed':
        return 'border-red-500 bg-red-50';
      case 'pending':
        return 'border-yellow-500 bg-yellow-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Complete Interview</h2>
            <p className="text-sm text-gray-600 mt-1">
              Mark interview as completed and provide outcome
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Interview Details */}
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">
                {interview.type.charAt(0).toUpperCase() + interview.type.slice(1)} Interview
              </h3>
              <p className="text-sm text-gray-600">
                {new Date(interview.date).toLocaleDateString()} at {interview.timeSlot}
              </p>
              <p className="text-sm text-gray-600">
                Technician: {interview.technicianName}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          {/* Outcome Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Interview Outcome *
            </label>
            <div className="space-y-3">
              {['passed', 'failed', 'pending'].map((outcome) => (
                <label
                  key={outcome}
                  className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                    formData.outcome === outcome
                      ? getOutcomeColor(outcome)
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="outcome"
                    value={outcome}
                    checked={formData.outcome === outcome}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <div className="flex items-center space-x-3">
                    {getOutcomeIcon(outcome)}
                    <div>
                      <span className="font-medium text-gray-900 capitalize">
                        {outcome}
                      </span>
                      <p className="text-sm text-gray-600">
                        {outcome === 'passed' && 'Technician met all requirements'}
                        {outcome === 'failed' && 'Technician did not meet requirements'}
                        {outcome === 'pending' && 'Decision pending further review'}
                      </p>
                    </div>
                  </div>
                  <div className={`ml-auto w-4 h-4 rounded-full border-2 ${
                    formData.outcome === outcome 
                      ? 'border-current bg-current' 
                      : 'border-gray-300'
                  }`}>
                    {formData.outcome === outcome && (
                      <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Interview Notes */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Interview Notes *
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Provide detailed notes about the interview, technician's performance, and reasoning for the outcome..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={4}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              These notes will be visible in the registration history
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !formData.notes.trim()}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Completing...
                </span>
              ) : (
                'Complete Interview'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InterviewCompletionModal;