import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Radio, Clock, MapPin, Heart, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface LiveUpdate {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: string;
  timestamp: string;
  isLive: boolean;
}

const LiveUpdates: React.FC = () => {
  const { data: updates = [], isLoading } = useQuery<LiveUpdate[]>({
    queryKey: ['liveUpdates'],
    queryFn: async () => {
      const response = await fetch('http://localhost:5000/api/updates?isLive=true');
      const result = await response.json();
      return result.updates || [];
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'crowd':
        return <MapPin size={16} className="text-blue-500" />;
      case 'medical':
        return <Heart size={16} className="text-red-500" />;
      case 'parking':
        return <MapPin size={16} className="text-purple-500" />;
      case 'event':
        return <Calendar size={16} className="text-green-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-500';
    }
  };

  return (
    <div className="w-80 bg-white shadow-lg border-l border-orange-200">
      <div className="p-4 border-b border-orange-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Radio size={20} className="text-red-500" />
            <h2 className="font-semibold text-gray-800">Live Updates</h2>
          </div>
          <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-medium">
            LIVE
          </span>
        </div>
      </div>

      <div className="h-full overflow-y-auto">
        {isLoading ? (
          <div className="p-4 text-center text-gray-500">
            Loading updates...
          </div>
        ) : updates.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            No live updates available
          </div>
        ) : (
          <div className="space-y-3 p-4">
            {updates.map((update) => (
              <div
                key={update.id}
                className={`bg-gray-50 p-3 rounded-lg border-l-4 ${getPriorityColor(update.priority)} hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start space-x-2">
                  {getCategoryIcon(update.category)}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-800 leading-tight">
                      {update.title}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      {update.description}
                    </p>
                    <div className="flex items-center mt-2 text-xs text-gray-500">
                      <Clock size={12} className="mr-1" />
                      {formatDistanceToNow(new Date(update.timestamp), { addSuffix: true })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Activate Windows Notice */}
        <div className="absolute bottom-4 right-4 text-gray-400 text-xs opacity-50">
          <p>Activate Windows</p>
          <p>Go to Settings to activate Windows.</p>
        </div>
      </div>
    </div>
  );
};

export default LiveUpdates;