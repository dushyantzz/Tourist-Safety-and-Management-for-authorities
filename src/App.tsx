// import React, { useState } from 'react';
// import { Header } from './components/Header';
// import { Sidebar } from './components/Sidebar';
// import { Dashboard } from './components/Dashboard';
// import { TouristIDs } from './components/TouristIDs';
// import { Heatmap } from './components/Heatmap';
// import { Alerts } from './components/Alerts';
// import { EFIR } from './components/EFIR';
// import { Settings } from './components/Settings';
// import { Analytics } from './components/Analytics';
// import { Geofences } from './components/Geofences';
// import { IncidentManagement } from './components/IncidentManagement';
// import { CaseManagement } from './components/CaseManagement';

// export type ActiveSection = 'dashboard' | 'tourist-ids' | 'heatmap' | 'alerts' | 'efir' | 'analytics' | 'geofences' | 'incidents' | 'cases' | 'settings';

// function App() {
//   const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');
//   const [sidebarOpen, setSidebarOpen] = useState(true);

//   const renderContent = () => {
//     switch (activeSection) {
//       case 'dashboard':
//         return <Dashboard />;
//       case 'tourist-ids':
//         return <TouristIDs />;
//       case 'heatmap':
//         return <Heatmap />;
//       case 'alerts':
//         return <Alerts />;
//       case 'efir':
//         return <EFIR />;
//       case 'analytics':
//         return <Analytics />;
//       case 'geofences':
//         return <Geofences />;
//       case 'incidents':
//         return <IncidentManagement />;
//       case 'cases':
//         return <CaseManagement />;
//       case 'settings':
//         return <Settings />;
//       default:
//         return <Dashboard />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       <Header 
//         activeSection={activeSection} 
//         setActiveSection={setActiveSection}
//         toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
//       />
//       <div className="flex">
//         <Sidebar 
//           isOpen={sidebarOpen}
//           activeSection={activeSection}
//           setActiveSection={setActiveSection}
//         />
//         <main className={`flex-1 p-8 transition-all duration-300 ${sidebarOpen ? 'ml-0' : ''} bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950`}>
//           {renderContent()}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;





import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TouristIDs } from './components/TouristIDs';
import { Heatmap } from './components/Heatmap';
import { Alerts } from './components/Alerts';
import { EFIR } from './components/EFIR';
import { Settings } from './components/Settings';
import { Analytics } from './components/Analytics';
import { Geofences } from './components/Geofences';
import { IncidentManagement } from './components/IncidentManagement';
import { CaseManagement } from './components/CaseManagement';
import { AuthPage, TouristData } from './components/AuthPage';
import { UserProfile } from './components/UserProfile';

// 🎬 Animations
import { motion, AnimatePresence } from 'framer-motion';

export type ActiveSection =
  | 'dashboard'
  | 'tourist-ids'
  | 'heatmap'
  | 'alerts'
  | 'efir'
  | 'analytics'
  | 'geofences'
  | 'incidents'
  | 'cases'
  | 'settings'
  | 'profile';

function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTourist, setCurrentTourist] = useState<TouristData | null>(null);

  const handleAuthSuccess = (touristData: TouristData) => {
    setCurrentTourist(touristData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setCurrentTourist(null);
    setIsAuthenticated(false);
    setActiveSection('dashboard');
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'tourist-ids':
        return <TouristIDs />;
      case 'heatmap':
        return <Heatmap />;
      case 'alerts':
        return <Alerts />;
      case 'efir':
        return <EFIR />;
      case 'analytics':
        return <Analytics />;
      case 'geofences':
        return <Geofences />;
      case 'incidents':
        return <IncidentManagement />;
      case 'cases':
        return <CaseManagement />;
      case 'settings':
        return <Settings />;
      case 'profile':
        return currentTourist ? (
          <UserProfile 
            touristData={currentTourist} 
            onUpdateProfile={setCurrentTourist} 
          />
        ) : <Dashboard />;
      default:
        return <Dashboard />;
    }
  };

  // Show auth page if not authenticated
  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-crypto-bg text-crypto-text-primary relative overflow-hidden">
      {/* 🌌 Crypto-style Background Glow Effects */}
      <motion.div
        className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-crypto-accent/10 blur-3xl rounded-full"
        animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-250px] right-[-250px] w-[700px] h-[700px] bg-emerald-500/8 blur-3xl rounded-full"
        animate={{ scale: [1.2, 1, 1.2], y: [0, -50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-teal-500/5 blur-3xl rounded-full"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] grid-pattern"></div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20"
      >
        <Header
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onLogout={handleLogout}
          touristName={currentTourist?.name}
        />
      </motion.div>

      <div className="flex relative z-10">
        {/* Sidebar with Slide-in */}
        <motion.div
          initial={{ x: -200 }}
          animate={{ x: sidebarOpen ? 0 : -250 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
          className="relative z-20"
        >
          <Sidebar
            isOpen={sidebarOpen}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </motion.div>

        {/* Main Content with Page Transition */}
        <main
          className={`flex-1 p-6 lg:p-8 transition-all duration-500 ${
            sidebarOpen ? 'ml-0' : ''
          } relative z-10`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
              className="crypto-card p-6 lg:p-8 "
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;

