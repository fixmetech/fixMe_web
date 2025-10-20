import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Calendar, 
  FileText, 
  BarChart3, 
  Users, 
  AlertTriangle,
  TrendingUp,
  Filter,
  Award,
  Clock,
  RefreshCw,
  CheckCircle,
  Loader
} from 'lucide-react';
import moderatorApi from '../../../services/moderatorApi';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('registration-analytics');
  const [dateRange, setDateRange] = useState('30d');
  const [exportFormat, setExportFormat] = useState('pdf');
  
  // State for real data
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [recentReports, setRecentReports] = useState([]);
  const [quickStats, setQuickStats] = useState({
    totalTechnicians: 0,
    approvalRate: 0,
    complaintsResolved: 0,
    avgQualityScore: 0
  });

  const reportTypes = [
    {
      id: 'technician-performance',
      name: 'Technician Performance Report',
      description: 'Detailed analysis of technician ratings, completion rates, and earnings',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      id: 'registration-analytics',
      name: 'Registration Analytics',
      description: 'Statistics on technician registrations, approvals, and rejections',
      icon: BarChart3,
      color: 'bg-green-500'
    },
    {
      id: 'complaint-summary',
      name: 'Complaint Summary Report',
      description: 'Analysis of customer complaints, resolutions, and trends',
      icon: AlertTriangle,
      color: 'bg-red-500'
    },
    {
      id: 'quality-metrics',
      name: 'Quality Metrics Report',
      description: 'Platform quality indicators and service standards compliance',
      icon: Award,
      color: 'bg-purple-500'
    },
    {
      id: 'probation-tracking',
      name: 'Probation Tracking Report',
      description: 'Status and progress of technicians on probation',
      icon: Clock,
      color: 'bg-yellow-500'
    }
  ];

  // Load report data when component mounts or parameters change
  useEffect(() => {
    loadReportData();
  }, [selectedReport, dateRange]);

  // Load initial quick stats
  useEffect(() => {
    loadQuickStats();
  }, []);

  const loadReportData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const params = { dateRange };
      const result = await moderatorApi.getReportData(selectedReport, params);
      
      if (result.success) {
        setReportData(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load report data');
      console.error('Report loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadQuickStats = async () => {
    try {
      // Load multiple reports to get quick stats
      const [registrationResult, complaintResult] = await Promise.all([
        moderatorApi.getRegistrationAnalytics({ dateRange: '30d' }),
        moderatorApi.getComplaintSummary({ dateRange: '30d' })
      ]);

      if (registrationResult.success && complaintResult.success) {
        setQuickStats({
          totalTechnicians: registrationResult.data.summary?.totalRegistrations || 0,
          approvalRate: registrationResult.data.summary?.approvalRate || 0,
          complaintsResolved: complaintResult.data.summary?.resolvedComplaints || 0,
          avgQualityScore: 4.6 // This could come from another API
        });
      }
    } catch (err) {
      console.error('Quick stats loading error:', err);
    }
  };

  const generateReport = async () => {
    setGenerating(true);
    
    try {
      const reportData = {
        reportType: selectedReport,
        format: exportFormat,
        dateRange
      };
      
      const result = await moderatorApi.exportReport(reportData);
      
      if (result.success) {
        // Add to recent reports
        const newReport = {
          id: result.data.reportId,
          name: result.data.fileName,
          type: getReportTypeName(selectedReport),
          generatedDate: new Date(result.data.generatedAt).toLocaleDateString(),
          size: result.data.size,
          format: exportFormat.toUpperCase(),
          status: 'Ready',
          downloadUrl: result.data.downloadUrl,
          fileName: result.data.fileName
        };
        
        setRecentReports(prev => [newReport, ...prev.slice(0, 9)]); // Keep last 10
        
        // Show success message
        alert(`Report generated successfully! Check the Recent Reports section to download.`);
      } else {
        alert(`Failed to generate report: ${result.error}`);
      }
    } catch (err) {
      console.error('Report generation error:', err);
      alert('Failed to generate report. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const downloadReport = async (report) => {
    try {
      if (report.downloadUrl) {
        // Direct download using the backend API
        const downloadUrl = moderatorApi.getReportDownloadUrl(report.id);
        window.open(downloadUrl, '_blank');
      } else {
        // Fallback: use the file URL
        const fileUrl = moderatorApi.getReportFileUrl(report.fileName);
        window.open(fileUrl, '_blank');
      }
    } catch (err) {
      console.error('Download error:', err);
      alert('Failed to download report. Please try again.');
    }
  };

  const getReportTypeName = (reportType) => {
    const names = {
      'registration-analytics': 'Registration Analytics',
      'complaint-summary': 'Complaint Summary',
      'probation-tracking': 'Probation Tracking'
    };
    return names[reportType] || reportType;
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'ready': return 'text-green-600 bg-green-100';
      case 'processing': return 'text-yellow-600 bg-yellow-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Moderator Reports</h1>
          <p className="text-gray-600 mt-1">Generate and download moderation reports</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button
            onClick={loadReportData}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white px-4 py-2 rounded-lg flex items-center"
          >
            {loading ? (
              <Loader className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Refresh
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error Loading Data</h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
              <button
                onClick={() => {
                  setError(null);
                  loadReportData();
                }}
                className="mt-3 text-sm bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1 rounded"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Generation */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Generate New Report</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Report Type Selection */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-4">Select Report Type</h3>
            <div className="space-y-3">
              {reportTypes.map((report) => (
                <div
                  key={report.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedReport === report.id
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedReport(report.id)}
                >
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${report.color} mr-3`}>
                      <report.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{report.name}</h4>
                      <p className="text-xs text-gray-500 mt-1">{report.description}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedReport === report.id
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedReport === report.id && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Configuration */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-4">Report Configuration</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Range
                </label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                  <option value="1y">Last Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Export Format
                </label>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="pdf">PDF</option>
                  <option value="excel">Excel</option>
                  <option value="csv">CSV</option>
                </select>
              </div>

              <div className="pt-4">
                <button
                  onClick={generateReport}
                  disabled={generating}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg flex items-center justify-center"
                >
                  {generating ? (
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <FileText className="h-4 w-4 mr-2" />
                  )}
                  {generating ? 'Generating...' : 'Generate Report'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg mr-4">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Technicians</p>
              <p className="text-2xl font-bold text-gray-900">{quickStats.totalTechnicians}</p>
              <p className="text-sm text-green-600">+18 this month</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg mr-4">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Approval Rate</p>
              <p className="text-2xl font-bold text-gray-900">{quickStats.approvalRate}%</p>
              <p className="text-sm text-green-600">+3% this month</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-red-100 p-3 rounded-lg mr-4">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Complaints Resolved</p>
              <p className="text-2xl font-bold text-gray-900">{quickStats.complaintsResolved}</p>
              <p className="text-sm text-green-600">94% resolution rate</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-lg mr-4">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Quality Score</p>
              <p className="text-2xl font-bold text-gray-900">{quickStats.avgQualityScore}</p>
              <p className="text-sm text-green-600">+0.2 this month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
            <div className="flex items-center space-x-2">
              <button className="text-gray-400 hover:text-gray-600">
                <Filter className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Generated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Size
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
              {recentReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{report.name}</div>
                        <div className="text-sm text-gray-500">{report.format}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {report.type}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {report.generatedDate}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {report.size}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {report.status === 'Ready' ? (
                      <button
                        onClick={() => downloadReport(report)}
                        className="text-purple-600 hover:text-purple-700 flex items-center"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </button>
                    ) : (
                      <span className="text-gray-400">Processing...</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {recentReports.length === 0 && (
            <div className="text-center py-8">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No reports generated yet</h3>
              <p className="mt-1 text-sm text-gray-500">Generate your first report using the form above.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;