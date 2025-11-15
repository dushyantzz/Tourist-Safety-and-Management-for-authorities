import React, { useState } from 'react';
import { FileText, User, Calendar, Clock, CheckCircle, AlertTriangle, Upload, Download, Eye, Edit, Search, Filter, Paperclip, FileSignature as Signature, Archive } from 'lucide-react';
import { motion } from 'framer-motion';

export const CaseManagement: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [showEFIRForm, setShowEFIRForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const cases = [
    {
      id: 'CASE-001',
      efirId: 'EFIR-2024-001',
      touristId: 'TID-1923',
      touristName: 'Sarah Johnson',
      incidentType: 'Missing Person',
      dateCreated: '2024-01-15 13:45:30',
      location: 'Fort Kochi, Kerala',
      status: 'Under Investigation',
      priority: 'HIGH',
      assignedOfficer: 'Inspector Raj Kumar',
      officerId: 'OFF-456',
      description: 'Tourist reported missing after failing to return to hotel. Last seen at Fort Kochi beach area.',
      evidence: [
        { type: 'Photo', name: 'last_known_location.jpg', size: '2.3 MB' },
        { type: 'GPS Log', name: 'location_history.gpx', size: '156 KB' },
        { type: 'Audio', name: 'witness_statement.mp3', size: '4.1 MB' }
      ],
      timeline: [
        { time: '13:45', action: 'Case created', officer: 'System' },
        { time: '14:00', action: 'Assigned to officer', officer: 'Inspector Raj Kumar' },
        { time: '14:30', action: 'Evidence uploaded', officer: 'Inspector Raj Kumar' },
        { time: '15:15', action: 'Witness interviewed', officer: 'Inspector Raj Kumar' }
      ],
      digitalSignature: false,
      lodged: false
    },
    {
      id: 'CASE-002',
      efirId: 'EFIR-2024-002',
      touristId: 'TID-7834',
      touristName: 'Hans Mueller',
      incidentType: 'Theft',
      dateCreated: '2024-01-15 11:15:20',
      location: 'Hampi Ruins, Karnataka',
      status: 'Evidence Collection',
      priority: 'MEDIUM',
      assignedOfficer: 'Sub-Inspector Priya Sharma',
      officerId: 'OFF-123',
      description: 'Tourist reported theft of camera equipment and passport while visiting Hampi ruins.',
      evidence: [
        { type: 'Photo', name: 'theft_scene.jpg', size: '1.8 MB' },
        { type: 'Document', name: 'stolen_items_list.pdf', size: '245 KB' }
      ],
      timeline: [
        { time: '11:15', action: 'Case created', officer: 'System' },
        { time: '11:30', action: 'Assigned to officer', officer: 'Sub-Inspector Priya Sharma' },
        { time: '12:00', action: 'Site inspection completed', officer: 'Sub-Inspector Priya Sharma' }
      ],
      digitalSignature: true,
      lodged: true
    },
    {
      id: 'CASE-003',
      efirId: 'EFIR-2024-003',
      touristId: 'TID-5623',
      touristName: 'Maria Garcia',
      incidentType: 'Assault',
      dateCreated: '2024-01-14 16:30:45',
      location: 'Goa Beach, Goa',
      status: 'Completed',
      priority: 'HIGH',
      assignedOfficer: 'Inspector Anil Desai',
      officerId: 'OFF-789',
      description: 'Tourist reported physical assault by unknown individuals near beach area.',
      evidence: [
        { type: 'Photo', name: 'medical_report.jpg', size: '3.2 MB' },
        { type: 'Video', name: 'cctv_footage.mp4', size: '45.7 MB' },
        { type: 'Document', name: 'witness_statements.pdf', size: '890 KB' }
      ],
      timeline: [
        { time: '16:30', action: 'Case created', officer: 'System' },
        { time: '16:45', action: 'Assigned to officer', officer: 'Inspector Anil Desai' },
        { time: '17:00', action: 'Medical examination', officer: 'Inspector Anil Desai' },
        { time: '18:30', action: 'CCTV footage obtained', officer: 'Inspector Anil Desai' },
        { time: '19:00', action: 'Case completed', officer: 'Inspector Anil Desai' }
      ],
      digitalSignature: true,
      lodged: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Under Investigation': return 'text-yellow-400 bg-yellow-600/20';
      case 'Evidence Collection': return 'text-blue-400 bg-blue-600/20';
      case 'Completed': return 'text-green-400 bg-green-600/20';
      case 'Closed': return 'text-gray-400 bg-gray-600/20';
      default: return 'text-gray-400 bg-gray-600/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-400 bg-red-600/20';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-600/20';
      case 'LOW': return 'text-green-400 bg-green-600/20';
      default: return 'text-gray-400 bg-gray-600/20';
    }
  };

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = caseItem.touristName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.efirId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         caseItem.incidentType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || caseItem.status.toLowerCase().replace(' ', '_') === filterStatus;
    return matchesSearch && matchesFilter;
  });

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
            E-FIR Generation & Case Management
          </h1>
          <p className="text-crypto-text-secondary mt-1">Automated FIR drafting with digital signatures and case tracking</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowEFIRForm(true)}
          className="crypto-btn flex items-center space-x-2"
        >
          <FileText className="h-4 w-4" />
          <span>Generate E-FIR</span>
        </motion.button>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="crypto-card p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Total Cases</p>
              <p className="text-2xl font-bold text-crypto-text-primary">47</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <FileText className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="crypto-card p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm font-medium">Under Investigation</p>
              <p className="text-2xl font-bold text-yellow-400">12</p>
            </div>
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg"
            >
              <Clock className="h-6 w-6 text-white" />
            </motion.div>
          </div>
        </motion.div>
        <div className="crypto-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm">Completed</p>
              <p className="text-2xl font-bold text-green-400">35</p>
            </div>
            <CheckCircle className="h-6 w-6 text-green-400" />
          </div>
        </div>
        <div className="crypto-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm">Digitally Signed</p>
              <p className="text-2xl font-bold text-purple-400">28</p>
            </div>
            <Signature className="h-6 w-6 text-purple-400" />
          </div>
        </div>
        <div className="crypto-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-crypto-text-secondary text-sm">Avg Resolution</p>
              <p className="text-2xl font-bold text-teal-400">2.3d</p>
            </div>
            <Calendar className="h-6 w-6 text-teal-400" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="crypto-card p-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-crypto-text-secondary" />
            <input
              type="text"
              placeholder="Search by case ID, tourist name, or incident type..."
              className="crypto-input w-full pl-10 pr-4 py-2"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="crypto-input px-4 py-2"
          >
            <option value="all">All Status</option>
            <option value="under_investigation">Under Investigation</option>
            <option value="evidence_collection">Evidence Collection</option>
            <option value="completed">Completed</option>
            <option value="closed">Closed</option>
          </select>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-crypto-text-primary hover:text-white transition-all duration-200"
          >
            <Filter className="h-4 w-4" />
            <span>More Filters</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Cases Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="crypto-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-crypto-surface/50">
              <tr className="text-left text-crypto-text-secondary text-sm">
                <th className="p-4">Case ID</th>
                <th className="p-4">E-FIR ID</th>
                <th className="p-4">Tourist</th>
                <th className="p-4">Incident Type</th>
                <th className="p-4">Date Created</th>
                <th className="p-4">Status</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Officer</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-crypto-border/30">
              {filteredCases.map((caseItem, index) => (
                <motion.tr 
                  key={caseItem.id} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 + index * 0.1, duration: 0.4 }}
                  className="border-b border-crypto-border/30 hover:bg-crypto-surface/30 transition-all duration-200"
                >
                  <td className="p-4 font-medium text-crypto-accent">{caseItem.id}</td>
                  <td className="p-4 font-medium text-crypto-accent">{caseItem.efirId}</td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-sm text-crypto-text-primary">{caseItem.touristName}</p>
                      <p className="text-xs text-crypto-text-secondary">{caseItem.touristId}</p>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-crypto-text-primary">{caseItem.incidentType}</td>
                  <td className="p-4 text-sm text-crypto-text-secondary">{caseItem.dateCreated.split(' ')[0]}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-crypto-surface/30 border border-crypto-border/30 text-white">
                      {caseItem.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-crypto-surface/30 border border-crypto-border/30 text-white">
                      {caseItem.priority}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-crypto-text-secondary">{caseItem.assignedOfficer}</td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedCase(caseItem)}
                        className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg transition-all duration-200"
                      >
                        <Eye className="h-3 w-3 text-white" />
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg transition-all duration-200"
                      >
                        <Edit className="h-3 w-3 text-white" />
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg transition-all duration-200"
                      >
                        <Download className="h-3 w-3 text-white" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Case Detail Modal */}
      {selectedCase && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h2 className="text-2xl font-bold">{selectedCase.id}</h2>
                  <span className="text-lg text-purple-400 font-medium">{selectedCase.efirId}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedCase.status)}`}>
                    {selectedCase.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(selectedCase.priority)}`}>
                    {selectedCase.priority}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="text-crypto-text-secondary hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Case Details */}
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-teal-400" />
                      <span>Case Information</span>
                    </h3>
                    <div className="bg-slate-900/50 rounded-lg p-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <span className="text-crypto-text-secondary text-sm">Tourist:</span>
                          <p className="font-medium">{selectedCase.touristName} ({selectedCase.touristId})</p>
                        </div>
                        <div>
                          <span className="text-crypto-text-secondary text-sm">Incident Type:</span>
                          <p className="font-medium">{selectedCase.incidentType}</p>
                        </div>
                        <div>
                          <span className="text-crypto-text-secondary text-sm">Location:</span>
                          <p className="font-medium">{selectedCase.location}</p>
                        </div>
                        <div>
                          <span className="text-crypto-text-secondary text-sm">Date Created:</span>
                          <p className="font-medium">{selectedCase.dateCreated}</p>
                        </div>
                        <div>
                          <span className="text-crypto-text-secondary text-sm">Assigned Officer:</span>
                          <p className="font-medium">{selectedCase.assignedOfficer}</p>
                        </div>
                        <div>
                          <span className="text-crypto-text-secondary text-sm">Officer ID:</span>
                          <p className="font-medium text-blue-400">{selectedCase.officerId}</p>
                        </div>
                      </div>
                      <div>
                        <span className="text-crypto-text-secondary text-sm">Description:</span>
                        <p className="mt-1">{selectedCase.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Evidence */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Paperclip className="h-5 w-5 text-teal-400" />
                      <span>Evidence & Attachments</span>
                    </h3>
                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="space-y-3">
                        {selectedCase.evidence.map((item: any, index: number) => (
                          <div key={index} className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 rounded-lg ${
                                item.type === 'Photo' ? 'bg-green-500/20' :
                                item.type === 'Video' ? 'bg-blue-500/20' :
                                item.type === 'Audio' ? 'bg-purple-500/20' :
                                'bg-gray-500/20'
                              }`}>
                                <Paperclip className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-crypto-text-secondary">{item.type} • {item.size}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button className="p-2 bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors">
                                <Eye className="h-3 w-3" />
                              </button>
                              <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                                <Download className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="mt-4 w-full border-2 border-dashed border-slate-600 rounded-lg p-4 text-center hover:border-slate-500 transition-colors">
                        <Upload className="h-6 w-6 text-crypto-text-secondary mx-auto mb-2" />
                        <p className="text-crypto-text-secondary">Upload Additional Evidence</p>
                      </button>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-teal-400" />
                      <span>Case Timeline</span>
                    </h3>
                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="space-y-4">
                        {selectedCase.timeline.map((event: any, index: number) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-teal-400 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-medium text-sm">{event.action}</p>
                                <span className="text-xs text-crypto-text-secondary">{event.time}</span>
                              </div>
                              <p className="text-xs text-crypto-text-secondary">by {event.officer}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions Sidebar */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Signature className="h-5 w-5 text-teal-400" />
                      <span>Digital Signature</span>
                    </h3>
                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-crypto-text-secondary text-sm">Status:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            selectedCase.digitalSignature ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {selectedCase.digitalSignature ? 'Signed' : 'Pending'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-crypto-text-secondary text-sm">Lodged:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            selectedCase.lodged ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {selectedCase.lodged ? 'Yes' : 'Pending'}
                          </span>
                        </div>
                      </div>
                      {!selectedCase.digitalSignature && (
                        <button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 py-2 px-4 rounded-lg transition-all duration-200">
                          Sign Digitally
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full bg-teal-600 hover:bg-teal-700 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <Edit className="h-4 w-4" />
                        <span>Update Case</span>
                      </button>
                      <button className="w-full bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Assign Officer</span>
                      </button>
                      <button className="w-full bg-green-600 hover:bg-green-700 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <CheckCircle className="h-4 w-4" />
                        <span>Mark Complete</span>
                      </button>
                      <button className="w-full bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <Download className="h-4 w-4" />
                        <span>Export PDF</span>
                      </button>
                      <button className="w-full bg-gray-600 hover:bg-gray-700 py-2 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
                        <Archive className="h-4 w-4" />
                        <span>Archive Case</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Document Archive</h3>
                    <div className="bg-slate-900/50 rounded-lg p-4">
                      <div className="text-center text-crypto-text-secondary">
                        <Archive className="h-8 w-8 mx-auto mb-2" />
                        <p className="text-sm">Secure repository with full audit trail</p>
                        <p className="text-xs mt-1">All documents are encrypted and timestamped</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};