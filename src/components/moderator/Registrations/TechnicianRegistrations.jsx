import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  CheckCircle, 
  XCircle,
  Clock,
  User,
  FileText,
  Camera,
  Phone,
  Award,
  AlertTriangle
} from 'lucide-react';
import RegistrationModal from './RegistrationModal';

const TechnicianRegistrations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const registrations = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+94 77 123 4567',
      profession: 'Electrician',
      experience: '8 years',
      submittedAt: '2024-01-15 10:30 AM',
      status: 'pending',
      type: 'professional', // professional, experience, probation
      documents: {
        nic: { uploaded: true, verified: false },
        photo: { uploaded: true, verified: false },
        certificate: { uploaded: true, verified: false },
        workSamples: { uploaded: false, verified: false },
        references: { uploaded: false, verified: false }
      },
      verificationStatus: {
        identity: 'pending',
        phone: 'verified',
        skills: 'pending',
        background: 'pending'
      },
      location: 'Colombo, Sri Lanka',
      specializations: ['Residential Wiring', 'Commercial Electrical', 'Solar Installation'],
      notes: 'Experienced electrician with valid certification'
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'mike.chen@email.com',
      phone: '+94 77 234 5678',
      profession: 'Plumber',
      experience: '5 years',
      submittedAt: '2024-01-15 09:15 AM',
      status: 'pending',
      type: 'experience',
      documents: {
        nic: { uploaded: true, verified: true },
        photo: { uploaded: true, verified: true },
        certificate: { uploaded: false, verified: false },
        workSamples: { uploaded: true, verified: false },
        references: { uploaded: true, verified: false }
      },
      verificationStatus: {
        identity: 'verified',
        phone: 'verified',
        skills: 'pending',
        background: 'pending'
      },
      location: 'Kandy, Sri Lanka',
      specializations: ['Pipe Installation', 'Leak Repair', 'Bathroom Renovation'],
      notes: 'No formal certification but extensive work portfolio'
    },
    {
      id: 3,
      name: 'Sarah Ahmed',
      email: 'sarah.ahmed@email.com',
      phone: '+94 77 345 6789',
      profession: 'Mechanic',
      experience: '3 years',
      submittedAt: '2024-01-14 16:45 PM',
      status: 'reviewing',
      type: 'professional',
      documents: {
        nic: { uploaded: true, verified: true },
        photo: { uploaded: true, verified: true },
        certificate: { uploaded: true, verified: true },
        workSamples: { uploaded: false, verified: false },
        references: { uploaded: false, verified: false }
      },
      verificationStatus: {
        identity: 'verified',
        phone: 'verified',
        skills: 'verified',
        background: 'pending'
      },
      location: 'Galle, Sri Lanka',
      specializations: ['Engine Repair', 'Brake Service', 'Oil Change'],
      notes: 'Recent graduate with automotive certification'
    }
  ];

  const filteredRegistrations = registrations.filter(registration => {
    const matchesSearch = 
      registration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      registration.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
      registration.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || registration.status === statusFilter;
    const matchesType = typeFilter === 'all' || registration.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'reviewing': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'approved': return 'text-green-600 bg-green-100 border-green-200';
      case 'rejected': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'professional': return 'text-green-600 bg-green-100';
      case 'experience': return 'text-purple-600 bg-purple-100';
      case 'probation': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case 'professional': return 'Verified Professional';
      case 'experience': return 'Verified by Experience';
      case 'probation': return 'On Probation';
      default: return type;
    }
  };

  const getVerificationIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'failed': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const openModal = (registration) => {
    setSelectedRegistration(registration);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedRegistration(null);
    setShowModal(false);
  };

  const handleApprove = (registrationId, badgeType) => {
    console.log(`Approving registration ${registrationId} with badge: ${badgeType}`);
    // Handle approval logic
  };

  const handleReject = (registrationId, reason) => {
    console.log(`Rejecting registration ${registrationId} for reason: ${reason}`);
    // Handle rejection logic
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Technician Registrations</h1>
          <p className="text-gray-600 mt-1">Review and verify technician applications</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            {filteredRegistrations.length} registrations
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search registrations..."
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
            <option value="reviewing">Reviewing</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="professional">Professional</option>
            <option value="experience">Experience</option>
            <option value="probation">Probation</option>
          </select>
        </div>
      </div>

      {/* Registrations List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profession
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Verification Status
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
              {filteredRegistrations.map((registration) => (
                <tr key={registration.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-purple-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{registration.name}</div>
                        <div className="text-sm text-gray-500">{registration.email}</div>
                        <div className="text-sm text-gray-500">{registration.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{registration.profession}</div>
                    <div className="text-sm text-gray-500">{registration.experience} experience</div>
                    <div className="text-sm text-gray-500">{registration.location}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(registration.type)}`}>
                      {getTypeBadge(registration.type)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(registration.verificationStatus.identity)}
                        <span className="text-xs text-gray-600">Identity</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(registration.verificationStatus.phone)}
                        <span className="text-xs text-gray-600">Phone</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getVerificationIcon(registration.verificationStatus.skills)}
                        <span className="text-xs text-gray-600">Skills</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(registration.status)}`}>
                      {registration.status.charAt(0).toUpperCase() + registration.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal(registration)}
                        className="text-purple-600 hover:text-purple-700 flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Review
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRegistrations.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No registrations found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Registration Modal */}
      {showModal && selectedRegistration && (
        <RegistrationModal
          registration={selectedRegistration}
          onClose={closeModal}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
    </div>
  );
};

export default TechnicianRegistrations;