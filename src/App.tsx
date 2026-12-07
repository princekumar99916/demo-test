import React, { useState, useEffect } from 'react';
import { DBData, User, SchoolSettings } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AIWidget } from './components/AIWidget';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Principal } from './pages/Principal';
import { Academics } from './pages/Academics';
import { Facilities } from './pages/Facilities';
import { Teachers } from './pages/Teachers';
import { Gallery } from './pages/Gallery';
import { Events } from './pages/Events';
import { Notices } from './pages/Notices';
import { Admission } from './pages/Admission';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { SuperAdminDashboard } from './components/dashboards/SuperAdminDashboard';
import { SchoolAdminDashboard } from './components/dashboards/SchoolAdminDashboard';
import { TeacherDashboard } from './components/dashboards/TeacherDashboard';
import { ParentDashboard } from './components/dashboards/ParentDashboard';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [data, setData] = useState<DBData | null>(null);
  const [activePage, setActivePage] = useState('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [defaultLoginRole, setDefaultLoginRole] = useState('student');
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/data');
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error("Error fetching data", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-amber-400 gap-3">
        <Loader2 className="w-10 h-10 animate-spin" />
        <p className="text-xs font-semibold tracking-wider uppercase text-slate-300">Loading DiziMedia School Portal...</p>
      </div>
    );
  }

  const handleOpenLogin = (role = 'student') => {
    setDefaultLoginRole(role);
    setLoginModalOpen(true);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setLoginModalOpen(false);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage('home');
  };

  const renderContent = () => {
    if (activePage === 'dashboard' && currentUser) {
      switch (currentUser.role) {
        case 'super_admin':
          return <SuperAdminDashboard data={data} currentUser={currentUser} onUpdateSettings={(newSet) => setData({ ...data, settings: newSet })} />;
        case 'school_admin':
          return <SchoolAdminDashboard data={data} currentUser={currentUser} onRefreshData={fetchData} />;
        case 'teacher':
          return <TeacherDashboard data={data} currentUser={currentUser} onRefreshData={fetchData} />;
        case 'parent':
          return <ParentDashboard data={data} currentUser={currentUser} onRefreshData={fetchData} />;
        case 'student':
          return <StudentDashboard data={data} currentUser={currentUser} />;
        default:
          return <Home settings={data.settings} setActivePage={setActivePage} notices={data.notices} />;
      }
    }

    switch (activePage) {
      case 'home':
        return <Home settings={data.settings} setActivePage={setActivePage} notices={data.notices} />;
      case 'about':
        return <About settings={data.settings} />;
      case 'principal':
        return <Principal settings={data.settings} />;
      case 'academics':
        return <Academics settings={data.settings} />;
      case 'facilities':
        return <Facilities settings={data.settings} />;
      case 'teachers':
        return <Teachers teachers={data.teachers} />;
      case 'gallery':
        return <Gallery />;
      case 'events':
        return <Events />;
      case 'notices':
        return <Notices notices={data.notices} />;
      case 'admission':
        return <Admission settings={data.settings} />;
      case 'contact':
        return <Contact settings={data.settings} />;
      default:
        return <Home settings={data.settings} setActivePage={setActivePage} notices={data.notices} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      <Navbar
        settings={data.settings}
        activePage={activePage}
        setActivePage={setActivePage}
        currentUser={currentUser}
        onOpenLogin={handleOpenLogin}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {renderContent()}
      </main>

      <Footer settings={data.settings} setActivePage={setActivePage} />

      <AIWidget settings={data.settings} />

      {loginModalOpen && (
        <Login
          settings={data.settings}
          defaultRole={defaultLoginRole}
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setLoginModalOpen(false)}
        />
      )}
    </div>
  );
}
