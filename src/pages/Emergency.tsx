import React from 'react';
import { Phone, MapPin, Heart, Shield, AlertTriangle, Clock } from 'lucide-react';

const Emergency: React.FC = () => {
  const emergencyContacts = [
    {
      category: 'Medical Emergency',
      icon: Heart,
      color: 'red',
      contacts: [
        { name: 'Emergency Medical Services', number: '108', description: 'Ambulance & Medical Emergency' },
        { name: 'Main Medical Camp', number: '+91-9876543210', description: 'Gate 3 - 24x7 Medical Camp' },
        { name: 'Trauma Center', number: '+91-9876543211', description: 'Critical Care & Emergency Surgery' },
      ]
    },
    {
      category: 'Security & Safety',
      icon: Shield,
      color: 'blue',
      contacts: [
        { name: 'Police Control Room', number: '100', description: 'Law & Order, Security Issues' },
        { name: 'Lost & Found', number: '+91-9876543212', description: 'Missing Persons & Items' },
        { name: 'Crowd Management', number: '+91-9876543213', description: 'Crowd Related Issues' },
      ]
    },
    {
      category: 'Fire & Disaster',
      icon: AlertTriangle,
      color: 'orange',
      contacts: [
        { name: 'Fire Department', number: '101', description: 'Fire Emergency & Rescue' },
        { name: 'Disaster Management', number: '+91-9876543214', description: 'Natural Disasters & Evacuation' },
        { name: 'Rescue Services', number: '+91-9876543215', description: 'Search & Rescue Operations' },
      ]
    },
    {
      category: 'General Help',
      icon: Phone,
      color: 'green',
      contacts: [
        { name: 'SimhaSaarthi Helpline', number: '1800-XXX-XXXX', description: 'General Assistance & Information' },
        { name: 'Tourist Helpline', number: '+91-9876543216', description: 'Tourism & Travel Assistance' },
        { name: 'Admin Office', number: '+91-9876543217', description: 'Administrative Issues' },
      ]
    }
  ];

  const importantLocations = [
    { name: 'Main Medical Camp', location: 'Gate 3, Near Main Ghat', type: 'medical' },
    { name: 'Police Control Room', location: 'Central Command Center', type: 'security' },
    { name: 'Fire Station', location: 'Entry Point A', type: 'emergency' },
    { name: 'Lost & Found Center', location: 'Gate 1, Information Desk', type: 'help' },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'red':
        return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: 'text-red-500' };
      case 'blue':
        return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'text-blue-500' };
      case 'orange':
        return { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', icon: 'text-orange-500' };
      case 'green':
        return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', icon: 'text-green-500' };
      default:
        return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-700', icon: 'text-gray-500' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-100 to-red-200 p-6 rounded-xl border border-red-300">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
            <Phone size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-red-800">Emergency Help</h1>
            <p className="text-red-700 mt-1">Quick access to emergency contacts and help services</p>
          </div>
        </div>
      </div>

      {/* Emergency Alert */}
      <div className="bg-red-600 text-white p-4 rounded-xl flex items-center space-x-3 animate-pulse">
        <AlertTriangle size={24} />
        <div>
          <p className="font-semibold">In case of emergency, call immediately!</p>
          <p className="text-sm opacity-90">Don't wait - every second counts in emergency situations</p>
        </div>
      </div>

      {/* Quick Emergency Numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a 
          href="tel:108" 
          className="bg-red-500 text-white p-4 rounded-xl text-center hover:bg-red-600 transition-colors"
        >
          <Heart size={24} className="mx-auto mb-2" />
          <div className="font-bold text-lg">108</div>
          <div className="text-sm opacity-90">Medical Emergency</div>
        </a>
        
        <a 
          href="tel:100" 
          className="bg-blue-500 text-white p-4 rounded-xl text-center hover:bg-blue-600 transition-colors"
        >
          <Shield size={24} className="mx-auto mb-2" />
          <div className="font-bold text-lg">100</div>
          <div className="text-sm opacity-90">Police Help</div>
        </a>
        
        <a 
          href="tel:101" 
          className="bg-orange-500 text-white p-4 rounded-xl text-center hover:bg-orange-600 transition-colors"
        >
          <AlertTriangle size={24} className="mx-auto mb-2" />
          <div className="font-bold text-lg">101</div>
          <div className="text-sm opacity-90">Fire Emergency</div>
        </a>
      </div>

      {/* Emergency Contacts */}
      <div className="space-y-6">
        {emergencyContacts.map((category) => {
          const colors = getColorClasses(category.color);
          const Icon = category.icon;
          
          return (
            <div key={category.category} className={`${colors.bg} ${colors.border} border-2 p-6 rounded-xl`}>
              <div className="flex items-center space-x-3 mb-4">
                <Icon size={24} className={colors.icon} />
                <h2 className={`text-xl font-semibold ${colors.text}`}>{category.category}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.contacts.map((contact, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-semibold text-gray-800 mb-1">{contact.name}</h3>
                    <a 
                      href={`tel:${contact.number}`}
                      className={`text-lg font-bold ${colors.text} hover:underline`}
                    >
                      {contact.number}
                    </a>
                    <p className="text-sm text-gray-600 mt-1">{contact.description}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Important Locations */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <MapPin size={24} className="text-orange-500 mr-2" />
          Important Emergency Locations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {importantLocations.map((location, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <MapPin size={16} className="text-orange-500 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-gray-800">{location.name}</h3>
                <p className="text-sm text-gray-600">{location.location}</p>
                <span className={`inline-block mt-1 text-xs px-2 py-1 rounded-full font-medium ${
                  location.type === 'medical' ? 'bg-red-100 text-red-700' :
                  location.type === 'security' ? 'bg-blue-100 text-blue-700' :
                  location.type === 'emergency' ? 'bg-orange-100 text-orange-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {location.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Operating Hours */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 p-6 rounded-xl">
        <div className="flex items-start space-x-3">
          <Clock size={24} className="text-green-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-green-800 mb-2">Service Hours</h3>
            <div className="text-green-700 text-sm space-y-1">
              <p>• Emergency Services: 24/7 Available</p>
              <p>• Medical Camps: 24/7 Available</p>
              <p>• Police Control Room: 24/7 Available</p>
              <p>• General Helpline: 6:00 AM - 10:00 PM</p>
              <p>• Administrative Office: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Emergency;