import React, { useState } from 'react';
import { MapPin, Plus, Edit, Trash2, AlertTriangle, Shield, Settings, Eye, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export const Geofences: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedZone, setSelectedZone] = useState<any>(null);

  const geofences = [
    {
      id: 'GF-001',
      name: 'Marina Beach Safe Zone',
      type: 'SAFE',
      riskLevel: 'LOW',
      coordinates: { lat: 13.0475, lng: 80.2824 },
      radius: 500,
      activeVisitors: 342,
      totalVisits: 2847,
      alerts: 5,
      status: 'ACTIVE',
      notifications: {
        entry: true,
        exit: true,
        extended_stay: false
      },
      rules: ['No swimming after 6 PM', 'Stay in designated areas']
    },
    {
      id: 'GF-002',
      name: 'High Crime Area - Sector 7',
      type: 'RESTRICTED',
      riskLevel: 'HIGH',
      coordinates: { lat: 13.0525, lng: 80.2750 },
      radius: 300,
      activeVisitors: 12,
      totalVisits: 156,
      alerts: 23,
      status: 'ACTIVE',
      notifications: {
        entry: true,
        exit: true,
        extended_stay: true
      },
      rules: ['Immediate alert on entry', 'Police dispatch required', 'Tourist advisory sent']
    },
    {
      id: 'GF-003',
      name: 'Fort Kochi Heritage Zone',
      type: 'MONITORED',
      riskLevel: 'MEDIUM',
      coordinates: { lat: 9.9658, lng: 76.2427 },
      radius: 750,
      activeVisitors: 89,
      totalVisits: 1923,
      alerts: 8,
      status: 'ACTIVE',
      notifications: {
        entry: false,
        exit: false,
        extended_stay: true
      },
      rules: ['Heritage site guidelines', 'Guided tours recommended']
    },
    {
      id: 'GF-004',
      name: 'Emergency Assembly Point',
      type: 'EMERGENCY',
      riskLevel: 'CRITICAL',
      coordinates: { lat: 19.0760, lng: 72.8777 },
      radius: 200,
      activeVisitors: 0,
      totalVisits: 45,
      alerts: 0,
      status: 'STANDBY',
      notifications: {
        entry: true,
        exit: true,
        extended_stay: false
      },
      rules: ['Emergency evacuation point', 'Medical assistance available']
    }
  ];

  const getZoneTypeColor = (type: string) => {
    switch (type) {
      case 'SAFE': return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'RESTRICTED': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'MONITORED': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'EMERGENCY': return 'text-purple-400 bg-purple-500/20 border-purple-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'LOW': return 'text-green-400 bg-green-500/20';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-500/20';
      case 'HIGH': return 'text-orange-400 bg-orange-500/20';
      case 'CRITICAL': return 'text-red-400 bg-red-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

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
        <div>
          <h1 className="text-3xl font-bold text-white font-medium" style={{ color: '#ffffff' }}>
            Geofence & Risk Zone Management
          </h1>
          <p className="text-crypto-text-secondary mt-1">Configure and monitor geographical boundaries</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCreateForm(true)}
          className="crypto-btn flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Create Geofence</span>
        </motion.button>
      </motion.div>

      {/* Zone Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Active Zones</p>
              <p className="text-2xl font-bold text-crypto-text-primary">12</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <MapPin className="h-6 w-6 text-white" />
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
              <p className="text-crypto-text-secondary text-sm font-medium">High Risk Zones</p>
              <p className="text-2xl font-bold text-red-400">3</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg"
            >
              <AlertTriangle className="h-6 w-6 text-white" />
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
              <p className="text-crypto-text-secondary text-sm font-medium">Zone Violations</p>
              <p className="text-2xl font-bold text-yellow-400">18</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <Shield className="h-6 w-6 text-white" />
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
              <p className="text-crypto-text-secondary text-sm font-medium">Tourists in Zones</p>
              <p className="text-2xl font-bold text-green-400">443</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <Users className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Map */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="lg:col-span-2 crypto-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
              >
                <MapPin className="h-5 w-5 text-white" />
              </motion.div>
              <h2 className="text-xl font-semibold text-crypto-text-primary">Zone Management Map</h2>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-sm text-crypto-text-secondary hover:text-crypto-text-primary px-3 py-1 rounded-lg glass transition-all duration-200"
              >
                Drawing Tools
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-sm text-crypto-text-secondary hover:text-crypto-text-primary px-3 py-1 rounded-lg glass transition-all duration-200"
              >
                Layers
              </motion.button>
            </div>
          </div>
          <div className="bg-crypto-surface/30 rounded-xl h-96 flex items-center justify-center relative overflow-hidden border border-crypto-border/30">
            <div className="absolute inset-0 bg-gradient-to-br from-crypto-accent/20 via-crypto-surface to-green-900/20"></div>
            
            {/* Simulated geofence zones */}
            <div className="absolute top-20 left-32 w-16 h-16 border-2 border-green-400 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute top-32 right-40 w-12 h-12 border-2 border-red-400 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute bottom-24 left-40 w-20 h-20 border-2 border-yellow-400 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute bottom-32 right-32 w-8 h-8 border-2 border-purple-400 rounded-full opacity-60 animate-pulse"></div>
            
            {/* Tourist markers */}
            <div className="absolute top-24 left-36 w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="absolute top-36 right-44 w-2 h-2 bg-blue-400 rounded-full"></div>
            <div className="absolute bottom-28 left-44 w-2 h-2 bg-blue-400 rounded-full"></div>
            
            <div className="relative z-10 text-center">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }}>
                <MapPin className="h-12 w-12 text-crypto-accent mx-auto mb-4" />
              </motion.div>
              <p className="text-crypto-text-primary font-medium">Interactive Geofence Map</p>
              <p className="text-sm text-crypto-text-secondary mt-2">Draw zones • Set boundaries • Configure alerts</p>
            </div>
          </div>
        </motion.div>

        {/* Zone List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center space-x-3 mb-6">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <Settings className="h-5 w-5 text-white" />
            </motion.div>
            <h2 className="text-xl font-semibold text-crypto-text-primary">Active Zones</h2>
          </div>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {geofences.map((zone, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
                className="bg-crypto-surface/30 rounded-lg p-4 border border-crypto-border/30 hover:border-crypto-accent/50 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-sm text-crypto-text-primary">{zone.name}</h3>
                  <div className="flex items-center space-x-1">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedZone(zone)}
                      className="p-1 text-crypto-text-secondary hover:text-crypto-accent transition-colors"
                    >
                      <Eye className="h-3 w-3" />
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-1 text-crypto-text-secondary hover:text-crypto-accent transition-colors"
                    >
                      <Edit className="h-3 w-3" />
                    </motion.button>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getZoneTypeColor(zone.type)}`}>
                    {zone.type}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(zone.riskLevel)}`}>
                    {zone.riskLevel}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-crypto-text-secondary">
                  <div>
                    <span>Visitors: </span>
                    <span className="text-crypto-text-primary font-medium">{zone.activeVisitors}</span>
                  </div>
                  <div>
                    <span>Alerts: </span>
                    <span className="text-crypto-text-primary font-medium">{zone.alerts}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Zone Details Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="crypto-card overflow-hidden"
      >
        <div className="p-6 border-b border-crypto-border/30">
          <h2 className="text-xl font-semibold text-crypto-text-primary">Zone Configuration</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-crypto-surface/30">
              <tr className="text-left text-crypto-text-secondary text-sm">
                <th className="p-4">Zone Name</th>
                <th className="p-4">Type</th>
                <th className="p-4">Risk Level</th>
                <th className="p-4">Radius</th>
                <th className="p-4">Active Visitors</th>
                <th className="p-4">Alerts</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {geofences.map((zone, index) => (
                <tr key={index} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors duration-200">
                  <td className="p-4 font-medium">{zone.name}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getZoneTypeColor(zone.type)}`}>
                      {zone.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(zone.riskLevel)}`}>
                      {zone.riskLevel}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-400">{zone.radius}m</td>
                  <td className="p-4 text-sm">{zone.activeVisitors}</td>
                  <td className="p-4 text-sm">{zone.alerts}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      zone.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {zone.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-teal-400 hover:bg-teal-500 rounded-lg transition-colors"
                      >
                        <Edit className="h-3 w-3 text-white" />
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-red-400 hover:bg-red-500 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-3 w-3 text-white" />
                      </motion.button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Zone Detail Modal */}
      {selectedZone && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{selectedZone.name}</h2>
                <button
                  onClick={() => setSelectedZone(null)}
                  className="text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Zone Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Type:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getZoneTypeColor(selectedZone.type)}`}>
                        {selectedZone.type}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Risk Level:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskLevelColor(selectedZone.riskLevel)}`}>
                        {selectedZone.riskLevel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Radius:</span>
                      <span>{selectedZone.radius}m</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedZone.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {selectedZone.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Statistics</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Active Visitors:</span>
                      <span className="font-medium">{selectedZone.activeVisitors}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Total Visits:</span>
                      <span className="font-medium">{selectedZone.totalVisits.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Alerts Generated:</span>
                      <span className="font-medium">{selectedZone.alerts}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
                <div className="space-y-3">
                  {Object.entries(selectedZone.notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-slate-400 capitalize">{key.replace('_', ' ')}:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        value ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {value ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Zone Rules</h3>
                <div className="bg-slate-900/50 rounded-lg p-4">
                  <ul className="space-y-2">
                    {selectedZone.rules.map((rule: string, index: number) => (
                      <li key={index} className="text-sm text-slate-400 flex items-start space-x-2">
                        <span className="text-teal-400 mt-1">•</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex space-x-4">
                <button className="flex-1 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 py-2 px-4 rounded-lg transition-all duration-200">
                  Edit Zone
                </button>
                <button className="flex-1 bg-red-600 hover:bg-red-700 py-2 px-4 rounded-lg transition-colors">
                  Delete Zone
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};