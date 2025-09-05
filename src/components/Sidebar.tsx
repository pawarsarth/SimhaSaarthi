import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  MessageCircle, 
  AlertTriangle, 
  FileText, 
  Phone,
  BarChart3,
  Users,
  Trophy,
  Shield
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { isAdmin } = useAuth();
  
  const isActive = (path: string) => location.pathname === path;
  
  const services = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/ask', icon: MessageCircle, label: 'Ask SimhaSaarthi' },
    { path: '/report', icon: AlertTriangle, label: 'Report Issue' },
    { path: '/guidelines', icon: FileText, label: 'Guidelines' },
    { path: '/emergency', icon: Phone, label: 'Emergency' },
  ];

  const operations = [
    { path: '/my-reports', icon: BarChart3, label: 'My Reports' },
    { path: '/community-wall', icon: Users, label: 'Community Wall' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  ];

  const adminMenu = [
    { path: '/admin', icon: Shield, label: 'Admin Panel' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg border-r border-orange-200">
      {/* Logo */}
      <div className="p-6 border-b border-orange-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">ॐ</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-800">SimhaSaarthi</h1>
            <p className="text-orange-600 text-sm">Simhastha 2028</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-6">
        {/* Services */}
        <div>
          <h3 className="text-orange-600 text-sm font-semibold uppercase tracking-wider mb-3">
            Services
          </h3>
          <div className="space-y-1">
            {services.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive(path)
                    ? 'bg-orange-100 text-orange-700 border-l-4 border-orange-500'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Operations */}
        <div>
          <h3 className="text-orange-600 text-sm font-semibold uppercase tracking-wider mb-3">
            Operations
          </h3>
          <div className="space-y-1">
            {operations.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive(path)
                    ? 'bg-orange-100 text-orange-700 border-l-4 border-orange-500'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Admin Section */}
        {isAdmin && (
          <div>
            <h3 className="text-orange-600 text-sm font-semibold uppercase tracking-wider mb-3">
              Admin & Volunteer
            </h3>
            <div className="space-y-1">
              {adminMenu.map(({ path, icon: Icon, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive(path)
                      ? 'bg-orange-100 text-orange-700 border-l-4 border-orange-500'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* User Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-orange-200 bg-orange-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">🙏</span>
          </div>
          <div>
            <p className="text-orange-700 text-sm font-medium">Blessed Pilgrim</p>
            <p className="text-orange-600 text-xs">हर हर महादेव</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;