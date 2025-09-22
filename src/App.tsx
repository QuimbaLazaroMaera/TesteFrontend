import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import PreRegistrationForm from './components/PreRegistrationForm';
import CandidatoDashboard from './components/CandidatoDashboard';
import AdminDashboard from './components/AdminDashboard';
import DadosCandidatoDashboard from './components/DadosCandidatoDashboard';

function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'preregistration' | 'dashboard' | 'editar-dados' | 'admin'>('login');

  const handleLogin = (numeroInscricao: string, isAdmin: boolean) => {
    if (isAdmin) {
      setCurrentScreen('admin');
    } else {
      setCurrentScreen('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen === 'login' && (
        <LoginScreen
          onNavigateToPreRegistration={() => setCurrentScreen('preregistration')}
          onLogin={handleLogin}
        />
      )}

      {currentScreen === 'preregistration' && (
        <PreRegistrationForm 
          onNavigateToLogin={() => setCurrentScreen('login')}
          onNavigateToDashboard={() => setCurrentScreen('dashboard')} 
        />
      )}

      {currentScreen === 'dashboard' && (
        <CandidatoDashboard
          onNavigateToPreRegistration={() => setCurrentScreen('preregistration')} 
          onNavigateToEditData={() => setCurrentScreen('editar-dados')} 
          onLogout={() => {
            localStorage.removeItem('numeroInscricao');
            localStorage.removeItem('isAdmin');
            setCurrentScreen('login');
          }}
        />
      )}

      {currentScreen === 'editar-dados' && (
        <DadosCandidatoDashboard
          onNavigateToDashboard={() => setCurrentScreen('dashboard')} 
          onLogout={() => {
            localStorage.removeItem('numeroInscricao');
            localStorage.removeItem('isAdmin');
            setCurrentScreen('login');
          }}
        />
      )}

      {currentScreen === 'admin' && (
        <AdminDashboard 
          onLogout={() => {
            localStorage.removeItem('numeroInscricao');
            localStorage.removeItem('isAdmin');
            setCurrentScreen('login');
          }}
        />
      )}
    </div>
  );
}

export default App;