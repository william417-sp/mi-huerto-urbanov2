import React, { useState, useEffect } from 'react';
import { Leaf, Users, Calendar, Camera, Book, Home, User, LogIn, MessageCircle } from 'lucide-react';
import { SplashScreen } from './components/SplashScreen';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';
import { PlantProfiles } from './components/PlantProfiles';
import { MyGarden } from './components/MyGarden';
import { CareCalendar } from './components/CareCalendar';
import { PestSolver } from './components/PestSolver';
import { Community } from './components/Community';
import { Chat } from './components/Chat';
import { NavigationBar } from './components/NavigationBar';

// Simulación de autenticación
const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga inicial
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const login = (email: string, password: string) => {
    // Simular login
    setUser({ 
      id: '1', 
      email, 
      name: email.split('@')[0],
      avatar: null
    });
  };

  const register = (name: string, email: string, password: string) => {
    // Simular registro
    setUser({ 
      id: '1', 
      email, 
      name,
      avatar: null
    });
  };

  const logout = () => {
    setUser(null);
  };

  return { user, loading, login, register, logout };
};

export default function App() {
  const { user, loading, login, register, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [selectedChat, setSelectedChat] = useState(null);

  if (loading) {
    return <SplashScreen />;
  }

  if (!user) {
    return <AuthScreen onLogin={login} onRegister={register} />;
  }

  if (selectedChat) {
    return (
      <Chat 
        chat={selectedChat} 
        onBack={() => setSelectedChat(null)}
        currentUser={user}
      />
    );
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard user={user} />;
      case 'plants':
        return <PlantProfiles />;
      case 'garden':
        return <MyGarden user={user} />;
      case 'calendar':
        return <CareCalendar user={user} />;
      case 'pest':
        return <PestSolver />;
      case 'community':
        return <Community user={user} onOpenChat={setSelectedChat} />;
      case 'profile':
        return (
          <div className="p-6 max-w-md mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="mb-2">{user.name}</h2>
              <p className="text-gray-600 mb-6">{user.email}</p>
              <button 
                onClick={logout}
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        );
      default:
        return <Dashboard user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pb-16">
        {renderActiveTab()}
      </div>
      <NavigationBar activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}