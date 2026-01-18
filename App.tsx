
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  BookOpen, 
  Gamepad2, 
  User, 
  Menu, 
  X, 
  Languages,
  LogOut,
  ChevronRight,
  Settings,
  // Added Target import to fix 'Cannot find name Target' error
  Target
} from 'lucide-react';
import { AppLevel, AppLanguage, UserProfile } from './types';
import Dashboard from './components/Dashboard';
import GameInterface from './components/GameInterface';
import DevInfo from './components/DevInfo';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('easy-english-user');
    return saved ? JSON.parse(saved) : null;
  });

  const [language, setLanguage] = useState<AppLanguage>(AppLanguage.EN);
  const [currentView, setCurrentView] = useState<'dashboard' | 'lessons' | 'games' | 'profile'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const t = language === AppLanguage.AR ? TRANSLATIONS.ar : TRANSLATIONS.en;
  const isRtl = language === AppLanguage.AR;

  const handleLevelSelect = (level: AppLevel) => {
    const newUser: UserProfile = {
      name: 'Guest Learner',
      avatar: 'https://picsum.photos/200',
      bio: 'Loves learning English!',
      level,
      progress: 0,
      streak: 1,
      points: 50,
    };
    setUser(newUser);
    localStorage.setItem('easy-english-user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('easy-english-user');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-6" dir={isRtl ? 'rtl' : 'ltr'}>
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-black text-blue-600 mb-4 tracking-tight">Easy English</h1>
            <p className="text-xl text-gray-500 font-medium">{t.chooseLevel}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[AppLevel.BEGINNER, AppLevel.INTERMEDIATE, AppLevel.ADVANCED].map((level) => (
              <button
                key={level}
                onClick={() => handleLevelSelect(level)}
                className="group relative bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border-4 border-transparent hover:border-blue-400 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-125 transition-transform">
                  <BookOpen size={80} />
                </div>
                <h3 className="text-3xl font-black text-gray-800 mb-2">{level}</h3>
                <p className="text-gray-500 font-semibold mb-8">
                  {level === AppLevel.BEGINNER ? 'Basic phrases & grammar' : 
                   level === AppLevel.INTERMEDIATE ? 'Communication & fluency' : 
                   'Professional mastery'}
                </p>
                <div className="flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all">
                  {t.startLearning} <ChevronRight size={20} />
                </div>
              </button>
            ))}
          </div>

          <DevInfo />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#F5F5F5] flex ${isRtl ? 'flex-row-reverse' : 'flex-row'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Navigation - Sidebar / Bottom Nav (Mobile) */}
      <aside className={`fixed inset-y-0 z-50 transition-transform lg:translate-x-0 lg:static lg:block
        ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} 
        ${isSidebarOpen ? 'translate-x-0' : (isRtl ? 'translate-x-full' : '-translate-x-full')}
        w-72 bg-white border-gray-100 flex flex-col p-6`}>
        
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-xl">EE</div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tighter">Easy English</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', icon: Home, label: t.dashboard },
            { id: 'lessons', icon: BookOpen, label: t.lessons },
            { id: 'games', icon: Gamepad2, label: t.games },
            { id: 'profile', icon: User, label: t.profile },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id as any);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all
                ${currentView === item.id 
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-blue-600'}`}
            >
              <item.icon size={22} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-6 border-t border-gray-100">
          <button 
            onClick={() => setLanguage(language === AppLanguage.EN ? AppLanguage.AR : AppLanguage.EN)}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 hover:text-indigo-600 transition-all"
          >
            <Languages size={22} />
            {language === AppLanguage.EN ? 'العربية' : 'English'}
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all"
          >
            <LogOut size={22} />
            {t.logout}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full relative">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between mb-8">
          <button onClick={() => setIsSidebarOpen(true)} className="p-3 bg-white rounded-2xl shadow-sm text-gray-600">
            <Menu size={24} />
          </button>
          <h2 className="text-xl font-black text-blue-600">Easy English</h2>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
            <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
          </div>
        </header>

        {/* View Switcher */}
        {currentView === 'dashboard' && (
          <Dashboard 
            user={user} 
            language={language} 
            onNavigate={(view) => setCurrentView(view)} 
          />
        )}
        
        {currentView === 'games' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black text-gray-800 mb-8">{t.games}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
               <button className="p-8 bg-white rounded-3xl border-2 border-transparent hover:border-blue-400 transition-all text-left shadow-sm">
                  <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                    <Gamepad2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{t.sentenceMaker}</h3>
                  <p className="text-gray-500">Build sentences to earn 10 points per win.</p>
               </button>
               <button className="p-8 bg-white rounded-3xl border-2 border-transparent hover:border-green-400 transition-all text-left shadow-sm">
                  <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center text-green-600 mb-6">
                    <Target size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{t.wordChallenge}</h3>
                  <p className="text-gray-500">Match the correct translations.</p>
               </button>
            </div>
            <GameInterface 
              type="sentence" 
              language={language === AppLanguage.AR ? 'Arabic' : 'English'} 
              onComplete={(s) => setUser({...user, points: user.points + s})} 
            />
          </div>
        )}

        {currentView === 'profile' && (
           <div className="max-w-2xl mx-auto bg-white p-12 rounded-[3rem] shadow-sm text-center border border-gray-100">
              <div className="relative inline-block mb-8">
                <img src={user.avatar} className="w-40 h-40 rounded-full border-8 border-blue-50 object-cover" alt="Profile" />
                <button className="absolute bottom-2 right-2 p-3 bg-blue-500 text-white rounded-full shadow-lg">
                  <Settings size={20} />
                </button>
              </div>
              <h2 className="text-4xl font-black text-gray-800 mb-2">{user.name}</h2>
              <p className="text-xl text-gray-400 font-medium mb-8">{user.bio}</p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-3xl">
                  <p className="text-sm font-bold text-gray-400 uppercase mb-1">Current Level</p>
                  <p className="text-2xl font-black text-blue-600">{user.level}</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-3xl">
                  <p className="text-sm font-bold text-gray-400 uppercase mb-1">Points</p>
                  <p className="text-2xl font-black text-green-600">{user.points}</p>
                </div>
              </div>

              <div className="mt-12 text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Learning Activity</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-blue-50 p-4 rounded-2xl">
                    <span className="font-bold text-blue-800">Lessons Completed</span>
                    <span className="text-blue-600 font-black">12</span>
                  </div>
                  <div className="flex justify-between items-center bg-green-50 p-4 rounded-2xl">
                    <span className="font-bold text-green-800">Quiz Accuracy</span>
                    <span className="text-green-600 font-black">94%</span>
                  </div>
                </div>
              </div>
           </div>
        )}

        {currentView === 'lessons' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-black text-gray-800 mb-8">{t.lessons} - {user.level}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="group bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <BookOpen size={28} />
                    </div>
                    <span className="text-xs font-black text-gray-300 uppercase tracking-widest">Lesson {i}</span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-800 mb-2">Essential Grammar {i}</h3>
                  <p className="text-gray-500 mb-6 font-medium">Master the foundational rules of {user.level} English.</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
                      <Target size={16} /> 15 mins
                    </div>
                    <button className="bg-gray-100 p-3 rounded-full text-gray-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <DevInfo />
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
        />
      )}
    </div>
  );
};

export default App;
