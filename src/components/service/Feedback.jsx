import React, { useState } from 'react';
import { Mail, Phone, MessageCircle, Filter, Check, Clock, Star } from 'lucide-react';

const sampleFeedbacks = [
  {
    id: 1,
    name: 'John Doe',
    phone: '123-456-7890',
    email: 'john@example.com',
    service: 'AC Repair',
    feedback: 'Great and quick service! The technician was professional and fixed the issue promptly.',
    review: 5,
    replied: false,
    replyMessage: '',
    createdAt: '2024-07-20',
  },
  {
    id: 2,
    name: 'Jane Smith',
    phone: '987-654-3210',
    email: 'jane@example.com',
    service: 'Plumbing',
    feedback: 'Could be faster, but job well done. The plumber was knowledgeable and cleaned up after the work.',
    review: 4,
    replied: true,
    replyMessage: 'Thank you for your feedback! We appreciate your patience and are working on improving our response times.',
    createdAt: '2024-07-18',
  },
  {
    id: 3,
    name: 'Mike Johnson',
    phone: '555-123-4567',
    email: 'mike@example.com',
    service: 'Electrical',
    feedback: 'Excellent work! Very satisfied with the electrical repairs. Highly recommend!',
    review: 5,
    replied: false,
    replyMessage: '',
    createdAt: '2024-07-22',
  },
];

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={`${
            i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
        />
      ))}
      <span className="ml-1 text-sm text-gray-600">({rating}/5)</span>
    </div>
  );
};

function Feedback() {
  const [feedbacks, setFeedbacks] = useState(sampleFeedbacks);
  const [showModal, setShowModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'replied', 'not-replied'

  const openReplyModal = (feedback) => {
    setSelectedFeedback(feedback);
    setReplyMessage(feedback.replyMessage || '');
    setShowModal(true);
  };

  const sendReply = () => {
    const updatedFeedbacks = feedbacks.map(feedback =>
      feedback.id === selectedFeedback.id
        ? { ...feedback, replied: true, replyMessage: replyMessage }
        : feedback
    );
    setFeedbacks(updatedFeedbacks);
    setShowModal(false);
    
    // Show success message
    const action = selectedFeedback.replied ? 'updated' : 'sent';
    alert(`Reply ${action} successfully to ${selectedFeedback.email}!`);
  };

  const filteredFeedbacks = feedbacks.filter(feedback => {
    if (filter === 'replied') return feedback.replied;
    if (filter === 'not-replied') return !feedback.replied;
    return true;
  });

  const getServiceColor = (service) => {
    const colors = {
      'AC Repair': 'bg-blue-50 text-blue-700 border-blue-200',
      'Plumbing': 'bg-green-50 text-green-700 border-green-200',
      'Electrical': 'bg-purple-50 text-purple-700 border-purple-200',
    };
    return colors[service] || 'bg-gray-50 text-gray-700 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Customer Feedback</h1>
          <p className="text-gray-600">Manage and respond to customer reviews and feedback</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <MessageCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Feedback</p>
                <p className="text-2xl font-bold text-gray-900">{feedbacks.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Replied</p>
                <p className="text-2xl font-bold text-gray-900">
                  {feedbacks.filter(f => f.replied).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {feedbacks.filter(f => !f.replied).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by:</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All ({feedbacks.length})
              </button>
              <button
                onClick={() => setFilter('not-replied')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === 'not-replied'
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Pending ({feedbacks.filter(f => !f.replied).length})
              </button>
              <button
                onClick={() => setFilter('replied')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === 'replied'
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Replied ({feedbacks.filter(f => f.replied).length})
              </button>
            </div>
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedbacks.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
              <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No feedback found</h3>
              <p className="text-gray-500">No feedback matches your current filter.</p>
            </div>
          ) : (
            filteredFeedbacks.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  {/* Customer Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Mail className="h-4 w-4" />
                            {item.email}
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="h-4 w-4" />
                            {item.phone}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getServiceColor(item.service)}`}>
                          {item.service}
                        </span>
                        {item.replied ? (
                          <span className="flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                            <Check className="h-3 w-3" />
                            Replied
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-medium">
                            <Clock className="h-3 w-3" />
                            Pending
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="mb-4">
                      <StarRating rating={item.review} />
                    </div>

                    {/* Feedback */}
                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed">{item.feedback}</p>
                    </div>

                    {/* Reply Section */}
                    {item.replied && (
                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mb-4">
                        <div className="flex items-start gap-2">
                          <MessageCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-900 mb-1">Your Reply:</p>
                            <p className="text-sm text-blue-800">{item.replyMessage}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        Received on {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                      <button
                        onClick={() => openReplyModal(item)}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                          item.replied
                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                        }`}
                      >
                        {item.replied ? 'Edit Reply' : 'Reply'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Enhanced Modal */}
      {showModal && (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">
                {selectedFeedback?.replied ? 'Edit Reply' : 'Reply'} to {selectedFeedback?.name}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Service: {selectedFeedback?.service} • Rating: {selectedFeedback?.review}/5
              </p>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Feedback:
                </label>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  "{selectedFeedback?.feedback}"
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Reply:
                </label>
                <textarea
                  rows="4"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                  placeholder="Thank you for your feedback..."
                />
              </div>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-b-xl flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 text-sm font-medium rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={sendReply}
                disabled={!replyMessage.trim()}
                className="px-6 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {selectedFeedback?.replied ? 'Update Reply' : 'Send Reply'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Feedback;