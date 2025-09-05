import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  MessageCircle, 
  Camera, 
  FileText, 
  Phone, 
  Activity,
  Clock
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface RecentActivity {
  id: string;
  question: string;
  timestamp: string;
  status: string;
  priority: string;
}

const Dashboard: React.FC = () => {
  const { data: recentActivities = [] } = useQuery<RecentActivity[]>({
    queryKey: ['recentQuestions'],
    queryFn: async () => {
      const response = await fetch('http://localhost:5000/api/questions');
      const result = await response.json();
      return result.questions || [];
    },
  });

  const serviceCards = [
    {
      title: 'Ask Questions',
      description: 'Get instant answers from guidelines',
      icon: MessageCircle,
      color: 'blue',
      link: '/ask',
    },
    {
      title: 'Report Issue',
      description: 'Upload photos of problems',
      icon: Camera,
      color: 'purple',
      link: '/report',
    },
    {
      title: 'View Guidelines',
      description: 'Access official documents',
      icon: FileText,
      color: 'orange',
      link: '/guidelines',
    },
    {
      title: 'Emergency Help',
      description: 'Quick access to emergency contacts',
      icon: Phone,
      color: 'red',
      link: '/emergency',
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return {
          bg: 'bg-blue-50',
          icon: 'text-blue-500',
          button: 'bg-blue-500 hover:bg-blue-600',
        };
      case 'purple':
        return {
          bg: 'bg-purple-50',
          icon: 'text-purple-500',
          button: 'bg-purple-500 hover:bg-purple-600',
        };
      case 'orange':
        return {
          bg: 'bg-orange-50',
          icon: 'text-orange-500',
          button: 'bg-orange-500 hover:bg-orange-600',
        };
      case 'red':
        return {
          bg: 'bg-red-50',
          icon: 'text-red-500',
          button: 'bg-red-500 hover:bg-red-600',
        };
      default:
        return {
          bg: 'bg-gray-50',
          icon: 'text-gray-500',
          button: 'bg-gray-500 hover:bg-gray-600',
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-100 to-orange-200 p-6 rounded-xl border border-orange-300">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">ॐ</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-orange-800">Welcome to SimhaSaarthi</h1>
            <p className="text-orange-700 mt-1">Your AI companion for Simhastha 2028</p>
          </div>
        </div>

        <div className="mt-6 bg-orange-200/50 p-4 rounded-lg border border-orange-300">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🙏</span>
            <div>
              <h3 className="font-semibold text-orange-800">हर हर महादेव</h3>
              <p className="text-orange-700 text-sm">Ask me anything about Simhastha 2028 - timings, routes, safety, and more!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {serviceCards.map((service) => {
          const colors = getColorClasses(service.color);
          const Icon = service.icon;
          
          return (
            <div
              key={service.title}
              className={`${colors.bg} p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-200 hover:-translate-y-1`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Icon size={32} className={colors.icon} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                </div>
                <Link
                  to={service.link}
                  className={`${colors.button} text-white px-6 py-2 rounded-lg font-medium transition-colors w-full`}
                >
                  Open
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <Activity size={24} className="text-orange-500" />
          <h2 className="text-xl font-semibold text-gray-800">Recent Activity</h2>
        </div>

        <div className="space-y-3">
          {recentActivities.slice(0, 5).map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <MessageCircle size={16} className="text-blue-500 mt-1 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 line-clamp-2">
                  {activity.question}
                </p>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs text-gray-500 flex items-center">
                    <Clock size={12} className="mr-1" />
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    activity.status === 'answered' 
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {activity.status}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    activity.priority === 'high' 
                      ? 'bg-red-100 text-red-700'
                      : activity.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {activity.priority}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;