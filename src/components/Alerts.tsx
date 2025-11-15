import React, { useState } from 'react';
import { AlertTriangle, Clock, MapPin, User, CheckCircle, Send, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

export const Alerts: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const alerts = [
    {
      id: 'ALT-001',
      time: '14:30',
      type: 'SOS Alert',
      severity: 'High',
      touristId: 'TID-2847',
      location: 'Marina Beach, Chennai',
      description: 'Emergency button activated',
      status: 'Active',
      respondingUnit: 'Unit-7'
    },
    {
      id: 'ALT-002',
      time: '13:45',
      type: 'Missing Person',
      severity: 'Critical',
      touristId: 'TID-1923',
      location: 'Fort Kochi, Kerala',
      description: 'No location update for 4+ hours',
      status: 'Investigating',
      respondingUnit: 'Unit-3'
    },
    {
      id: 'ALT-003',
      time: '12:20',
      type: 'Medical Emergency',
      severity: 'High',
      touristId: 'TID-3456',
      location: 'Mysore Palace, Karnataka',
      description: 'Medical assistance requested',
      status: 'Resolved',
      respondingUnit: 'Unit-12'
    },
    {
      id: 'ALT-004',
      time: '11:15',
      type: 'Theft Report',
      severity: 'Medium',
      touristId: 'TID-7834',
      location: 'Hampi Ruins, Karnataka',
      description: 'Tourist reported theft of belongings',
      status: 'Active',
      respondingUnit: 'Unit-5'
    },
    {
      id: 'ALT-005',
      time: '10:30',
      type: 'Safety Warning',
      severity: 'Low',
      touristId: 'TID-9876',
      location: 'Connaught Place, Delhi',
      description: 'Entered high-risk zone',
      status: 'Acknowledged',
      respondingUnit: null
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-400 bg-red-600/20';
      case 'High': return 'text-orange-400 bg-orange-600/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-600/20';
      case 'Low': return 'text-green-400 bg-green-600/20';
      default: return 'text-gray-400 bg-gray-600/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-red-400 bg-red-600/20';
      case 'Investigating': return 'text-yellow-400 bg-yellow-600/20';
      case 'Acknowledged': return 'text-blue-400 bg-blue-600/20';
      case 'Resolved': return 'text-green-400 bg-green-600/20';
      default: return 'text-gray-400 bg-gray-600/20';
    }
  };

  const filteredAlerts = selectedFilter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.status.toLowerCase() === selectedFilter);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-3xl font-bold text-white font-medium" style={{ color: '#ffffff' }}>Alerts & Emergency Response</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="crypto-input px-3 py-1 text-sm rounded-lg"
            >
              <option value="all">All Alerts</option>
              <option value="active">Active</option>
              <option value="investigating">Investigating</option>
              <option value="acknowledged">Acknowledged</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="crypto-btn px-4 py-2 rounded-lg"
          >
            Create Alert
          </motion.button>
        </div>
      </motion.div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Critical Alerts</p>
              <p className="text-3xl font-bold text-red-400">2</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg "
            >
              <AlertTriangle className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Active Responses</p>
              <p className="text-3xl font-bold text-yellow-400">3</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg "
            >
              <Send className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Resolved Today</p>
              <p className="text-3xl font-bold text-green-400">8</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg "
            >
              <CheckCircle className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Avg Response Time</p>
              <p className="text-3xl font-bold text-blue-400">4m</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg "
            >
              <Clock className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Alerts Feed */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="crypto-card"
      >
        <div className="p-6 border-b border-crypto-border/30">
          <h2 className="text-xl font-semibold text-crypto-text-primary">Alert Feed</h2>
        </div>
        <div className="divide-y divide-crypto-border/30">
          {filteredAlerts.map((alert, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              className="p-6 hover:bg-crypto-surface/30 transition-all duration-200"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-sm text-crypto-text-secondary flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{alert.time}</span>
                    </span>
                    <span className="text-sm font-medium text-crypto-text-primary">{alert.type}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                      {alert.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-crypto-text-secondary" />
                      <span className="text-sm text-crypto-text-primary">Tourist: <span className="text-crypto-accent font-medium">{alert.touristId}</span></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-crypto-text-secondary" />
                      <span className="text-sm text-crypto-text-primary">{alert.location}</span>
                    </div>
                    {alert.respondingUnit && (
                      <div className="flex items-center space-x-2">
                        <Send className="h-4 w-4 text-crypto-text-secondary" />
                        <span className="text-sm text-crypto-text-primary">Unit: <span className="text-blue-400 font-medium">{alert.respondingUnit}</span></span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-crypto-text-secondary text-sm mb-4">{alert.description}</p>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  {alert.status === 'Active' && (
                    <>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-3 py-1 rounded-lg text-sm transition-all duration-200 "
                      >
                        Acknowledge
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="crypto-btn px-3 py-1 rounded-lg text-sm"
                      >
                        Dispatch Unit
                      </motion.button>
                    </>
                  )}
                  {alert.status === 'Investigating' && (
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 px-3 py-1 rounded-lg text-sm transition-all duration-200 "
                    >
                      Update Status
                    </motion.button>
                  )}
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass px-3 py-1 rounded-lg text-sm transition-all duration-200"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Response Actions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="crypto-card p-6"
      >
        <h2 className="text-xl font-semibold mb-4 text-crypto-text-primary">Quick Response Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 p-4 rounded-lg transition-all duration-200 text-left "
          >
            <AlertTriangle className="h-6 w-6 mb-2" />
            <h3 className="font-semibold text-crypto-text-primary">Emergency Dispatch</h3>
            <p className="text-sm text-crypto-text-secondary mt-1">Send immediate response team</p>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 p-4 rounded-lg transition-all duration-200 text-left "
          >
            <Send className="h-6 w-6 mb-2" />
            <h3 className="font-semibold text-crypto-text-primary">Broadcast Alert</h3>
            <p className="text-sm text-crypto-text-secondary mt-1">Send safety warning to area</p>
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 p-4 rounded-lg transition-all duration-200 text-left "
          >
            <User className="h-6 w-6 mb-2" />
            <h3 className="font-semibold text-crypto-text-primary">Contact Tourist</h3>
            <p className="text-sm text-crypto-text-secondary mt-1">Direct communication channel</p>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};