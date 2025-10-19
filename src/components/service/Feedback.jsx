import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Filter, Check, Clock, Star } from 'lucide-react';
import { useFeedbacks } from '../../hooks/useServiceCenterApi';
import { usePopup } from '../CommonPopUp';
import CommonPopup from '../CommonPopUp';

//Rating stars
const StarRating = ({ rating }) => {
  const normalized = Math.min(5, Math.round(rating > 5 ? rating / 5 : rating));
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={`${i < normalized ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        />
      ))}
      <span className="ml-1 text-sm text-gray-600">({normalized}/5)</span>
    </div>
  );
};

function Feedback() {
  const { feedbacks, fetchFeedbacks, replyFeedback, loading, error } = useFeedbacks();

  const { popup, hidePopup, crud } = usePopup();

  const [showModal, setShowModal] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'replied', 'not-replied'

  // ✅ Unified replied logic: true only if replymessage exists
  const isReplied = (feedback) => Boolean(feedback.replymessage?.trim());

  // Load feedbacks from backend
  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const openReplyModal = (feedback) => {
    setSelectedFeedback(feedback);
    setReplyMessage(feedback.replymessage || '');
    setShowModal(true);
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  const sendReply = async () => {
    if (!selectedFeedback) return;

    const result = await replyFeedback(
      selectedFeedback.id,
      selectedFeedback.servicecenterid,
      selectedFeedback.customerid,
      selectedFeedback.serviceid,
      selectedFeedback.appointmentid,
      replyMessage
    );

    if (result.success) {
      fetchFeedbacks();
      setShowModal(false);
      crud.saved('Reply');
    } else {
      // alert('Failed to send reply. Please try again.');
      crud.failed('Send reply');
    }
  };

  const filteredFeedbacks = feedbacks.filter((feedback) => {
    if (filter === 'replied') return isReplied(feedback);
    if (filter === 'not-replied') return !isReplied(feedback);
    return true;
  });

  const getServiceColor = (service) => {
    const colors = {
      'AC Repair': 'bg-blue-50 text-blue-700 border-blue-200',
      Plumbing: 'bg-green-50 text-green-700 border-green-200',
      Electrical: 'bg-purple-50 text-purple-700 border-purple-200',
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

      {/* popup message */}
        {popup.show && (
        <CommonPopup
          message={popup.message}
          type={popup.type}
          onClose={hidePopup}
        />
      )}

        {/* Loading & Error states */}
        {loading && <p className="text-gray-500">Loading feedbacks...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        {/* Stats Cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Total */}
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

            {/* Replied */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Check className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Replied</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {feedbacks.filter((f) => isReplied(f)).length}
                  </p>
                </div>
              </div>
            </div>

            {/* Pending */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {feedbacks.filter((f) => !isReplied(f)).length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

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
                Pending ({feedbacks.filter((f) => !isReplied(f)).length})
              </button>
              <button
                onClick={() => setFilter('replied')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === 'replied'
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Replied ({feedbacks.filter((f) => isReplied(f)).length})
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
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {item.customer?.firstName} {item.customer?.lastName}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          {item.customer?.phone}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium border ${getServiceColor(
                            item.service?.serviceName
                          )}`}
                        >
                          {item.service?.serviceName}
                        </span>
                        {isReplied(item) ? (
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
                      <StarRating rating={Number(item.rate)} />
                    </div>

                    {/* Feedback */}
                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed">{item.requestmessage}</p>
                    </div>

                    {/* Reply Section */}
                    {isReplied(item) && (
                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg mb-4">
                        <div className="flex items-start gap-2">
                          <MessageCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-900 mb-1">Your Reply:</p>
                            <p className="text-sm text-blue-800">{item.replymessage}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        Received on {new Date(item.requestdate).toLocaleDateString()}
                      </span>
                      <button
                        onClick={() => openReplyModal(item)}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                          isReplied(item)
                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                        }`}
                      >
                        {isReplied(item) ? 'Edit Reply' : 'Reply'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Reply Modal */}
      {showModal && selectedFeedback && (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">
                {isReplied(selectedFeedback) ? 'Edit Reply' : 'Reply'} to{' '}
                {selectedFeedback.customer?.firstName} {selectedFeedback.customer?.lastName}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Service: {selectedFeedback.service?.serviceName} • Rating: {selectedFeedback.rate}/5
              </p>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Original Feedback:
                </label>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  "{selectedFeedback.requestmessage}"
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
                {isReplied(selectedFeedback) ? 'Update Reply' : 'Send Reply'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Feedback;
