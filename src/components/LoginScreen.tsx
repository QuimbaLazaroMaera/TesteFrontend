import React, { useState } from 'react';
import { User, Lock } from 'lucide-react';

interface LoginScreenProps {
  onNavigateToPreRegistration: () => void;
  onLogin: (numeroInscricao: string, isAdmin: boolean) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigateToPreRegistration, onLogin }) => {
  const [candidateNumber, setCandidateNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/candidatos/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          numeroInscricao: candidateNumber,
          password: password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erro ao fazer login.');
      }

      const data = await response.json();
      localStorage.setItem('numeroInscricao', data.numeroInscricao);
      localStorage.setItem('isAdmin', data.isAdmin.toString());
      onLogin(data.numeroInscricao, data.isAdmin);
    } catch (err: any) {
      setError(err.message || 'Erro ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-50">
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4">
                <img
                  src="/LogoUnilurio.png"  // Adjusted path (remove src/ if using public folder)
                  alt="Logotipo"
                  className="w-20 h-20 rounded-full object-cover border-4 shadow-md"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Pré-Inscrição Unilúrio</h2>
              <p className="text-gray-600">Entre com as suas credenciais</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="candidateNumber"
                    value={candidateNumber}
                    onChange={(e) => setCandidateNumber(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-200"
                    placeholder="Digite o seu número de candidato"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all duration-200"
                    placeholder="Digite a sua senha"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 shadow-lg hover:shadow-xl"
              >
                {loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-center text-gray-600 mb-4">
                Ainda não fez a pré-inscrição?
              </p>
              <button
                onClick={onNavigateToPreRegistration}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-xl transition-colors duration-200 border border-gray-300"
              >
                Fazer Pré-Inscrição
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginScreen;