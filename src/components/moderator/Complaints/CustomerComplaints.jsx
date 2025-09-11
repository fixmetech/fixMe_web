import React, { useState } from 'react';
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
  Star
} from 'lucide-react';
import ComplaintModal from './ComplaintModal';

const CustomerComplaints = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const complaints = [
    {
      id: 1,
      customer: {
        name: 'kasun Silva',
        email: 'kasun@gmail.com',
        phone: '+94 77 123 4567',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
      },
      technician: {
        name: 'Kamindu Mendis',
        email: 'kamindu@email.com',
        phone: '+94 77 234 5678',
        profession: 'Electrician',
        badge: 'professional',
        rating: 4.2
      },
      service: {
        name: 'Electrical Wiring',
        date: '2024-01-15',
        time: '10:00 AM',
        price: 5000
      },
      complaint: {
        title: 'Poor service quality',
        description: 'The technician did not complete the work properly and left a mess. The wiring was not done according to standards.',
        category: 'service_quality',
        severity: 'high',
        submittedAt: '2024-01-16 09:30 AM',
        evidence: ['photo1.jpg', 'photo2.jpg'],
        status: 'investigating'
      },
      resolution: {
        action: '',
        refundAmount: 0,
        notes: '',
        resolvedAt: null
      }
    },
    {
      id: 2,
      customer: {
        name: 'Thilan Weerasinghe',
        email: 'thilan@email.com',
        phone: '+94 77 345 6789',
        avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
      },
      technician: {
        name: 'Dumini Dehigoda',
        email: 'dumini@email.com',
        phone: '+94 77 456 7890',
        profession: 'Plumber',
        badge: 'experience',
        rating: 4.8
      },
      service: {
        name: 'Pipe Repair',
        date: '2024-01-14',
        time: '2:00 PM',
        price: 3500
      },
      complaint: {
        title: 'Late arrival and unprofessional behavior',
        description: 'Technician arrived 2 hours late without notice and was rude when questioned about the delay.',
        category: 'behavior',
        severity: 'medium',
        submittedAt: '2024-01-15 08:15 AM',
        evidence: [],
        status: 'pending'
      },
      resolution: {
        action: '',
        refundAmount: 0,
        notes: '',
        resolvedAt: null
      }
    },
    {
      id: 3,
      customer: {
        name: 'Theeshawa Perera',
        email: 'theeshawa@email.com',
        phone: '+94 77 567 8901',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
      },
      technician: {
        name: 'Parami Jayasinghe',
        email: 'parami@email.com',
        phone: '+94 77 678 9012',
        profession: 'Mechanic',
        badge: 'probation',
        rating: 3.9
      },
      service: {
        name: 'Car Engine Repair',
        date: '2024-01-13',
        time: '11:00 AM',
        price: 15000
      },
      complaint: {
        title: 'Overcharging and hidden fees',
        description: 'Was charged extra fees that were not mentioned initially. Total bill was 50% higher than quoted.',
        category: 'billing',
        severity: 'high',
        submittedAt: '2024-01-14 03:20 PM',
        evidence: ['receipt.jpg', 'quote.pdf'],
        status: 'resolved'
      },
      resolution: {
        action: 'partial_refund',
        refundAmount: 2500,
        notes: 'Partial refund issued for overcharging. Technician warned about pricing transparency.',
        resolvedAt: '2024-01-15 11:00 AM'
      }
    }
  ];

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = 
      complaint.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.technician.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.complaint.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || complaint.complaint.status === statusFilter;
    const matchesSeverity = severityFilter === 'all' || complaint.complaint.severity === severityFilter;
    
    return matchesSearch && matchesStatus && matchesSeverity;
  });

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

  const handleResolve = (complaintId, resolution) => {
    console.log(`Resolving complaint ${complaintId}:`, resolution);
    // Handle resolution logic
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Complaints</h1>
          <p className="text-gray-600 mt-1">Investigate and resolve customer complaints</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            {filteredComplaints.length} complaints
          </span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-lg mr-4">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {complaints.filter(c => c.complaint.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg mr-4">
              <AlertTriangle className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Investigating</p>
              <p className="text-2xl font-bold text-gray-900">
                {complaints.filter(c => c.complaint.status === 'investigating').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg mr-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-gray-900">
                {complaints.filter(c => c.complaint.status === 'resolved').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg mr-4">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">High Severity</p>
              <p className="text-2xl font-bold text-gray-900">
                {complaints.filter(c => c.complaint.severity === 'high').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
          
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Severity</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>

      {/* Complaints List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Complaint
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Technician
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredComplaints.map((complaint) => (
                <tr key={complaint.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{complaint.complaint.title}</div>
                      <div className="text-sm text-gray-500 line-clamp-2">{complaint.complaint.description}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {complaint.complaint.submittedAt}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={complaint.customer.avatar}
                        alt={complaint.customer.name}
                        className="h-8 w-8 rounded-full mr-3"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{complaint.customer.name}</div>
                        <div className="text-sm text-gray-500">{complaint.customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{complaint.technician.name}</div>
                      <div className="text-sm text-gray-500">{complaint.technician.profession}</div>
                      <div className="flex items-center mt-1">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(complaint.technician.badge)}`}>
                          {getBadgeLabel(complaint.technician.badge)}
                        </span>
                        <div className="ml-2 flex items-center">
                          <Star className="w-3 h-3 text-yellow-400 mr-1" />
                          <span className="text-xs text-gray-600">{complaint.technician.rating}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(complaint.complaint.severity)}`}>
                      {complaint.complaint.severity.charAt(0).toUpperCase() + complaint.complaint.severity.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(complaint.complaint.status)}`}>
                      {complaint.complaint.status.charAt(0).toUpperCase() + complaint.complaint.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal(complaint)}
                        className="text-purple-600 hover:text-purple-700 flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Investigate
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredComplaints.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No complaints found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Complaint Modal */}
      {showModal && selectedComplaint && (
        <ComplaintModal
          complaint={selectedComplaint}
          onClose={closeModal}
          onResolve={handleResolve}
        />
      )}
    </div>
  );
};

export default CustomerComplaints;