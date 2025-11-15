import React from 'react';
import { Users, AlertCircle, FileX, Phone, TrendingUp, MapPin, Clock, Shield, Activity, Zap, Target, Gauge, Wifi, Database, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Tourists', value: '2,847', change: '+12%', icon: Users, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-500/10' },
    { label: 'Active Alerts', value: '23', change: '-8%', icon: AlertCircle, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-500/10' },
    { label: 'Avg Response Time', value: '4.2m', change: '-15%', icon: Clock, color: 'from-green-500 to-emerald-600', bgColor: 'bg-green-500/10' },
    { label: 'Safety Score', value: '94.8%', change: '+2.1%', icon: Shield, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-500/10' },
  ];

  const liveAlerts = [
    { time: '14:32', id: 'TID-2847', type: 'PANIC', severity: 'CRITICAL', location: 'Marina Beach', status: 'ACTIVE', priority: 1 },
    { time: '14:28', id: 'TID-1923', type: 'GEOFENCE_VIOLATION', severity: 'HIGH', location: 'Restricted Zone A', status: 'DISPATCHED', priority: 2 },
    { time: '14:25', id: 'TID-3456', type: 'ANOMALY', severity: 'MEDIUM', location: 'Mysore Palace', status: 'ACKNOWLEDGED', priority: 3 },
    { time: '14:20', id: 'TID-7834', type: 'MISSING_PERSON', severity: 'HIGH', location: 'Last: Hampi Ruins', status: 'INVESTIGATING', priority: 1 },
  ];

  const recentIncidents = [
    { time: '14:30', id: 'TID-2847', location: 'Marina Beach', type: 'SOS Alert', status: 'Active' },
    { time: '13:45', id: 'TID-1923', location: 'Fort Kochi', type: 'Missing Person', status: 'Investigating' },
    { time: '12:20', id: 'TID-3456', location: 'Mysore Palace', type: 'Medical Emergency', status: 'Resolved' },
    { time: '11:15', id: 'TID-7834', location: 'Hampi Ruins', type: 'Theft Report', status: 'Active' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'HIGH': return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'LOW': return 'text-green-400 bg-green-500/20 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl lg:text-4xl font-medium text-white mb-2"
            style={{ color: '#ffffff' }}
          >
            Real-Time Monitoring Dashboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-crypto-text-secondary text-lg"
          >
            Live monitoring and incident management
          </motion.p>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="flex items-center space-x-2"
        >
          <div className="crypto-card px-4 py-2 border border-crypto-accent/20 ">
            <div className="flex items-center space-x-3">
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 bg-crypto-accent rounded-full"
              />
              <span className="text-crypto-text-primary font-medium">Live</span>
            </div>
          </div>
        </motion.div>
      </motion.div>





      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative overflow-hidden"
          >
            <div className="crypto-card p-6 hover:border-crypto-accent/30 hover: transition-all duration-300 group">
              <div className="flex items-center justify-between mb-6">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} `}
                >
                  <stat.icon className="h-6 w-6 text-white" />
                </motion.div>
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + index * 0.1, type: "spring", stiffness: 500 }}
                  className={`text-xs font-medium px-3 py-1 rounded-full border ${
                    stat.change.startsWith('+') 
                      ? 'text-crypto-accent bg-crypto-accent/20 border-crypto-accent/30' 
                      : 'text-red-400 bg-red-500/20 border-red-500/30'
                  }`}
                >
                  {stat.change}
                </motion.div>
              </div>
              <div>
                <p className="text-crypto-text-secondary text-sm font-medium mb-2">{stat.label}</p>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="text-3xl font-bold text-crypto-text-primary"
                >
                  {stat.value}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {/* Real-Time Map */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="xl:col-span-2 crypto-card overflow-hidden hover:border-crypto-accent/30  transition-all duration-300"
        >
          <div className="p-6 border-b border-crypto-border/30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg "
                >
                  <MapPin className="h-5 w-5 text-white" />
                </motion.div>
                <div>
                  <h2 className="text-xl font-semibold text-crypto-text-primary">Live Tourist Tracking</h2>
                  <p className="text-sm text-crypto-text-secondary">Real-time location monitoring with risk analysis</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.8, type: "spring", stiffness: 500 }}
                className="flex items-center space-x-2 crypto-card px-3 py-1 border border-crypto-accent/20"
              >
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 bg-crypto-accent rounded-full"
                />
                <span className="text-xs text-crypto-text-secondary">2,847 Active</span>
              </motion.div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-crypto-accent rounded-full"></div>
                  <span className="text-xs text-crypto-text-muted">Low Risk</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-xs text-crypto-text-muted">Medium Risk</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span className="text-xs text-crypto-text-muted">High Risk</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-crypto-bg/80 h-80 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-crypto-accent/5 via-crypto-bg to-emerald-500/5"></div>
            <div className="relative z-10 text-center">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <MapPin className="h-12 w-12 text-crypto-accent mx-auto mb-4" />
              </motion.div>
              <p className="text-crypto-text-primary font-medium">Interactive Heat Map</p>
              <p className="text-sm text-crypto-text-muted mt-2">Density visualization • Cluster analysis • Risk zones</p>
            </div>
            
            {/* Animated map points */}
            {/* Tourist clusters */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2, type: "spring" }}
              className="absolute top-16 left-24 w-8 h-8 bg-crypto-accent/20 rounded-full flex items-center justify-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 bg-crypto-accent rounded-full"
              />
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.2, type: "spring" }}
              className="absolute top-28 right-28 w-12 h-12 bg-yellow-400/20 rounded-full flex items-center justify-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-4 h-4 bg-yellow-400 rounded-full"
              />
            </motion.div>
            
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 2.4, type: "spring" }}
              className="absolute bottom-20 left-32 w-6 h-6 bg-red-400/20 rounded-full flex items-center justify-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="w-2 h-2 bg-red-400 rounded-full"
              />
            </motion.div>
            
            {/* Individual tourists */}
            <motion.div
              key="tourist-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.6 }}
              className="absolute w-2 h-2 bg-crypto-accent/70 rounded-full"
              style={{ top: '24%', left: '36%' }}
            />
            <motion.div
              key="tourist-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.7 }}
              className="absolute w-2 h-2 bg-crypto-accent/70 rounded-full"
              style={{ top: '36%', right: '44%' }}
            />
            <motion.div
              key="tourist-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8 }}
              className="absolute w-2 h-2 bg-crypto-accent/70 rounded-full"
              style={{ bottom: '28%', left: '44%' }}
            />
            <motion.div
              key="tourist-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.9 }}
              className="absolute w-2 h-2 bg-crypto-accent/70 rounded-full"
              style={{ top: '48%', left: '48%' }}
            />
            <motion.div
              key="tourist-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.0 }}
              className="absolute w-2 h-2 bg-crypto-accent/70 rounded-full"
              style={{ bottom: '36%', right: '36%' }}
            />
          </div>
        </motion.div>

        {/* Live Alert Feed */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.7, duration: 0.6 }}
          className="crypto-card overflow-hidden hover:border-red-500/30  transition-all duration-300"
        >
          <div className="p-6 border-b border-crypto-border/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="p-2 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg "
                >
                  <Zap className="h-5 w-5 text-white" />
                </motion.div>
                <div>
                  <h2 className="text-xl font-semibold text-crypto-text-primary">Live Alert Feed</h2>
                  <p className="text-sm text-crypto-text-secondary">Priority-based incident stream</p>
                </div>
              </div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2, type: "spring", stiffness: 500 }}
                className="crypto-card px-3 py-1 border border-red-500/20 bg-red-500/10"
              >
                <div className="flex items-center space-x-2">
                  <motion.div 
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 bg-red-400 rounded-full"
                  />
                  <span className="text-xs text-red-400 font-medium">23 Active</span>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
              {liveAlerts.map((alert, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className="crypto-card p-4 border border-crypto-border/30 hover:border-crypto-accent/30 hover: transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`w-3 h-3 rounded-full ${
                          alert.priority === 1 ? 'bg-red-400' : 
                          alert.priority === 2 ? 'bg-orange-400' : 'bg-yellow-400'
                        }`}
                      />
                      <span className="text-xs text-crypto-text-muted">{alert.time}</span>
                      <span className="text-sm font-medium text-crypto-accent">{alert.id}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="mb-4">
                    <p className="text-sm font-medium text-crypto-text-primary group-hover:text-crypto-accent transition-colors duration-200">
                      {alert.type.replace('_', ' ')}
                    </p>
                    <p className="text-xs text-crypto-text-muted mt-1">{alert.location}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      alert.status === 'ACTIVE' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                      alert.status === 'DISPATCHED' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                      alert.status === 'ACKNOWLEDGED' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      'bg-crypto-accent/20 text-crypto-accent border-crypto-accent/30'
                    }`}>
                      {alert.status}
                    </span>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-xs text-crypto-accent hover:text-crypto-accent-dark font-medium px-2 py-1 rounded transition-colors duration-200"
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Safety Score Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.6 }}
          className="crypto-card p-6 hover:border-crypto-accent/30  transition-all duration-300"
        >
          <div className="flex items-center space-x-3 mb-8">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg "
            >
              <Gauge className="h-5 w-5 text-white" />
            </motion.div>
            <h2 className="text-xl font-semibold text-crypto-text-primary">Safety Score Distribution</h2>
          </div>
          <div className="space-y-6">
            {[
              { label: 'Excellent (90-100)', value: '68%', width: 68, color: 'from-crypto-accent to-emerald-500' },
              { label: 'Good (70-89)', value: '24%', width: 24, color: 'from-yellow-500 to-amber-500' },
              { label: 'Fair (50-69)', value: '6%', width: 6, color: 'from-orange-500 to-red-500' },
              { label: 'Poor (0-49)', value: '2%', width: 2, color: 'from-red-500 to-red-600' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.8 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-crypto-text-secondary">{item.label}</span>
                  <span className="text-sm font-medium text-crypto-text-primary">{item.value}</span>
                </div>
                <div className="w-full bg-crypto-border/30 rounded-full h-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.width}%` }}
                    transition={{ delay: 3 + index * 0.1, duration: 1, ease: "easeOut" }}
                    className={`bg-gradient-to-r ${item.color} h-3 rounded-full `}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.6 }}
          className="crypto-card p-6 hover:border-purple-500/30 transition-all duration-300"
        >
          <div className="flex items-center space-x-3 mb-8">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <Activity className="h-5 w-5 text-white" />
            </motion.div>
            <h2 className="text-xl font-semibold text-crypto-text-primary">System Health & AI Status</h2>
          </div>
          <div className="space-y-6">
            {[
              { icon: Wifi, label: 'IoT Devices Online', value: '98.7%', color: 'text-crypto-accent', status: 'bg-crypto-accent' },
              { icon: Brain, label: 'AI Prediction Engine', value: 'Active', color: 'text-blue-400', status: 'bg-blue-400' },
              { icon: Database, label: 'Blockchain Sync', value: 'Syncing', color: 'text-yellow-400', status: 'bg-yellow-400' },
              { icon: Activity, label: 'Response Time', value: '4.2m avg', color: 'text-crypto-accent', status: 'bg-crypto-accent' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 3.2 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-crypto-surface/30 transition-all duration-200 group"
              >
                <div className="flex items-center space-x-3">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className={`h-5 w-5 ${item.color} group-hover:scale-110 transition-transform duration-200`} />
                  </motion.div>
                  <span className="text-crypto-text-secondary group-hover:text-crypto-text-primary transition-colors duration-200">
                    {item.label}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-3 h-3 ${item.status} rounded-full`}
                  />
                  <span className={`text-sm font-medium ${item.color}`}>{item.value}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      {/* Recent Incidents */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="crypto-card p-6 hover:border-crypto-accent/30 transition-all duration-300"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 45 }}
              transition={{ duration: 0.4 }}
              className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <Target className="h-5 w-5 text-white" />
            </motion.div>
            <div>
              <h2 className="text-xl font-semibold text-crypto-text-primary">Recent Incidents</h2>
              <p className="text-sm text-crypto-text-secondary">Latest incident reports and status updates</p>
            </div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="crypto-btn text-sm"
          >
            View All
          </motion.button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-crypto-text-muted text-sm border-b border-crypto-border/30">
                <th className="pb-4 font-medium">Time</th>
                <th className="pb-4 font-medium">Tourist ID</th>
                <th className="pb-4 font-medium">Location</th>
                <th className="pb-4 font-medium">Alert Type</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentIncidents.map((incident, index) => (
                <motion.tr 
                  key={index} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 3.5 + index * 0.1 }}
                  whileHover={{ backgroundColor: 'rgba(42, 42, 42, 0.3)' }}
                  className="border-b border-crypto-border/20 hover:bg-crypto-surface/20 transition-all duration-200 group"
                >
                  <td className="py-4 text-sm text-crypto-text-secondary">{incident.time}</td>
                  <td className="py-4 text-sm font-medium text-crypto-accent">{incident.id}</td>
                  <td className="py-4 text-sm text-crypto-text-secondary">{incident.location}</td>
                  <td className="py-4 text-sm text-crypto-text-primary">{incident.type}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      incident.status === 'Active' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                      incident.status === 'Investigating' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                      'bg-crypto-accent/20 text-crypto-accent border-crypto-accent/30'
                    }`}>
                      {incident.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="crypto-btn text-xs px-4 py-1"
                    >
                      View
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

