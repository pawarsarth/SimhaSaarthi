import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { FileText, Search, Filter } from 'lucide-react';

interface Guideline {
  id: string;
  title: string;
  category: string;
  content: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
}

const Guidelines: React.FC = () => {
  const { data: guidelines = [], isLoading } = useQuery<Guideline[]>({
    queryKey: ['guidelines'],
    queryFn: async () => {
      const response = await fetch('http://localhost:5000/api/guidelines');
      const result = await response.json();
      return result.guidelines || [];
    },
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'spiritual':
        return '🙏';
      case 'safety':
        return '🛡️';
      case 'accommodation':
        return '🏠';
      case 'health':
        return '⚕️';
      default:
        return '📋';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-100 to-orange-200 p-6 rounded-xl border border-orange-300">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
            <FileText size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-orange-800">View Guidelines</h1>
            <p className="text-orange-700 mt-1">Access official documents and important information</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search guidelines..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white">
              <option value="">All Categories</option>
              <option value="spiritual">Spiritual</option>
              <option value="safety">Safety</option>
              <option value="accommodation">Accommodation</option>
              <option value="health">Health</option>
            </select>
          </div>
        </div>
      </div>

      {/* Guidelines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isLoading ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            Loading guidelines...
          </div>
        ) : guidelines.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            No guidelines available
          </div>
        ) : (
          guidelines.map((guideline) => (
            <div
              key={guideline.id}
              className={`bg-white p-6 rounded-xl shadow-sm border-2 hover:shadow-lg transition-all duration-200 ${getPriorityColor(guideline.priority)}`}
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl">
                  {getCategoryIcon(guideline.category)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{guideline.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(guideline.priority)}`}>
                      {guideline.priority}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">
                      {guideline.category}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {guideline.content}
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                      Read Full Document
                    </button>
                    <div className="text-xs text-gray-500">
                      Updated: {new Date(guideline.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Important Notice */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 p-6 rounded-xl">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">⚠️</div>
          <div>
            <h3 className="font-semibold text-red-800 mb-2">Important Notice</h3>
            <p className="text-red-700 text-sm">
              Please ensure you read and follow all guidelines for a safe and spiritually fulfilling experience at Simhastha 2028. 
              These guidelines are updated regularly based on the latest arrangements and safety protocols.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guidelines;