import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Users, 
  MessageCircle, 
  AlertTriangle, 
  Radio, 
  BarChart3, 
  CheckCircle,
  Clock,
  TrendingUp
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface AdminStats {
  totalUsers: number;
  totalQuestions: number;
  totalReports: number;
  activeUpdates: number;
  pendingReports: number;
  resolvedReports: number;
}

const Admin: React.FC = () => {
  const { data: stats } = useQuery<AdminStats>({
    queryKey: ['adminStats'],
    queryFn: async () => {
      const response = await fetch('http://localhost:5000/api/admin/stats');
      const result = await response.json();
      return result.stats;
    },
  });

  const { data: reports = [] } = useQuery({
    queryKey: ['adminReports'],
    queryFn: async () => {
      const response = await fetch('http://localhost:5000/api/reports');
      const result = await response.json();
      return result.reports || [];
    },
  });

  const statsCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: Users,
      color: 'blue',
      change: '+12%'
    },
    {
      title: 'Questions Asked',
      value: stats?.totalQuestions || 0,
      icon: MessageCircle,
      color: 'green',
      change: '+8%'
    },
    {
      title: 'Reports Submitted',
      value: stats?.totalReports || 0,
      icon: AlertTriangle,
      color: 'yellow',
      change: '+15%'
    },
    {
      title: 'Live Updates',
      value: stats?.activeUpdates || 0,
      icon: Radio,
      color: 'purple',
      change: '+3%'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'text-blue-500' };
      case 'green':
        return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', icon: 'text-green-500' };
      case 'yellow':
        return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', icon: 'text-yellow-500' };
      case 'purple':
        return { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: 'text-purple-500' };
      default:
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', icon: 'text-gray-500' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported':
        return 'bg-yellow-100 text-yellow-700';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700';
      case 'resolved':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-100 to-orange-200 p-6 rounded-xl border border-orange-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <BarChart3 size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-orange-800">Admin Dashboard</h1>
              <p className="text-orange-700 mt-1">Monitor and manage SimhaSaarthi operations</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-orange-700 text-sm">Last updated</p>
            <p className="text-orange-800 font-medium">Just now</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
          const colors = getColorClasses(stat.color);
          const Icon = stat.icon;
          
          return (
            <div
              key={stat.title}
              className={`${colors.bg} ${colors.border} border p-6 rounded-xl hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-3xl font-bold ${colors.text} mt-2`}>
                    {stat.value.toLocaleString()}
                  </p>
                  <div className="flex items-center mt-2">
                    <TrendingUp size={16} className="text-green-500 mr-1" />
                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                    <span className="text-sm text-gray-500 ml-1">vs last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center`}>
                  <Icon size={24} className={colors.icon} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reports Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <AlertTriangle size={24} className="text-orange-500 mr-2" />
            Reports Overview
          </h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-yellow-500" />
                <span className="font-medium text-yellow-700">Pending Reports</span>
              </div>
              <span className="text-xl font-bold text-yellow-700">{stats?.pendingReports || 0}</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-500" />
                <span className="font-medium text-green-700">Resolved Reports</span>
              </div>
              <span className="text-xl font-bold text-green-700">{stats?.resolvedReports || 0}</span>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600">Resolution Rate</div>
              <div className="text-2xl font-bold text-gray-800">
                {stats ? Math.round((stats.resolvedReports / stats.totalReports) * 100) : 0}%
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ 
                    width: `${stats ? (stats.resolvedReports / stats.totalReports) * 100 : 0}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">System Health</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-green-700">API Status</span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium">
                Healthy
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-green-700">Database</span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium">
                Connected
              </span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-green-700">Live Updates</span>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports Management */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Recent Reports</h2>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors">
            View All Reports
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Report</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Priority</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Time</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.slice(0, 5).map((report: any) => (
                <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-800">{report.title}</div>
                      <div className="text-sm text-gray-500">{report.location}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium capitalize">
                      {report.category}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.priority === 'high' ? 'bg-red-100 text-red-700' :
                      report.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {report.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-500">
                    {formatDistanceToNow(new Date(report.timestamp), { addSuffix: true })}
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-orange-600 hover:text-orange-700 font-medium text-sm">
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Admin;