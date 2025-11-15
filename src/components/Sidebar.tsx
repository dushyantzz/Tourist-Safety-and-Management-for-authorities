import React from 'react';
import { Map, TrendingUp, AlertTriangle, FileText, Bell, Activity, Wifi, Database, User } from 'lucide-react';
import { ActiveSection } from '../App';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeSection, setActiveSection }) => {
  const quickLinks = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'heatmap', label: 'Real-time Map', icon: Map },
    { id: 'alerts', label: 'High-Risk Zones', icon: TrendingUp },
    { id: 'alerts', label: 'Missing Persons', icon: AlertTriangle },
    { id: 'efir', label: 'Recent E-FIRs', icon: FileText },
  ];

  return (
    <motion.aside 
      initial={{ x: -250 }}
      animate={{ x: isOpen ? 0 : -250 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
      className={`glass border-r border-crypto-border/50 transition-all duration-300 ${
        isOpen ? 'w-64' : 'w-0 overflow-hidden'
      } lg:w-64 h-screen -lg`}
    >
      <div className="p-6 h-full flex flex-col">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-lg font-semibold gradient-text">Quick Access</h2>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative bg-red-500/20 border border-red-500/30 rounded-full w-8 h-8 flex items-center justify-center"
          >
            <Bell className="h-4 w-4 text-red-400" />
            <motion.span 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 bg-red-500 rounded-full w-2 h-2"
            />
          </motion.div>
        </motion.div>
        
        {/* Quick Links */}
        <nav className="space-y-2 flex-1">
          {quickLinks.map((link, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSection(link.id as ActiveSection)}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left hover:bg-crypto-card hover:border-crypto-accent/20 border border-transparent transition-all duration-200 group"
            >
              <link.icon className="h-5 w-5 text-crypto-accent group-hover:text-crypto-accent group-hover:scale-110 transition-all duration-200" />
              <span className="text-crypto-text-secondary group-hover:text-crypto-text-primary transition-colors duration-200">
                {link.label}
              </span>
            </motion.button>
          ))}
        </nav>

        {/* System Status */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 crypto-card p-4"
        >
          <h3 className="text-sm font-semibold text-crypto-text-muted mb-4 tracking-wide">SYSTEM STATUS</h3>
          <div className="space-y-3">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-crypto-surface/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <Wifi className="h-4 w-4 text-crypto-accent" />
                <span className="text-sm text-crypto-text-secondary">IoT Devices</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-crypto-accent rounded-full animate-pulse"></div>
                <span className="text-crypto-accent text-sm font-medium">Online</span>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-crypto-surface/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <Activity className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-crypto-text-secondary">AI Predictions</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-blue-400 text-sm font-medium">Active</span>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-crypto-surface/50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <Database className="h-4 w-4 text-yellow-400" />
                <span className="text-sm text-crypto-text-secondary">Database Sync</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-yellow-400 text-sm font-medium">Syncing</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.aside>
  );
};