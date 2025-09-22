import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserCheck, 
  MapPin, 
  Printer, 
  Search,
  Filter,
  BarChart3,
  PieChart,
  ArrowLeft,
  Gavel
} from 'lucide-react';

interface FullCandidate {
  numeroCandidato: string;
  nomeCompleto: string;
  genero: 'Masculino' | 'Feminino';
  idade: number;
  telemovel: string;
  localExame: string;
  curso1: string;
  disciplinas1: string;
  curso2?: string;
  disciplinas2?: string;
  provincia: string;
  distrito: string;
}

interface JuryCandidate {
  numeroCandidato: string;
  nomeCompleto: string;
  genero: 'Masculino' | 'Feminino';
  idade: number;
  telemovel: string;
  localExame: string;
  provincia: string;
  disciplinas: string; // Changed to hold multiple disciplines
}

interface Jury {
  juryName: string;
  candidates: JuryCandidate[];
  totalSeats: number;
}

interface AdminDashboardProps {
  onLogout: () => void;
}

interface Stats {
  totalCandidatos: number;
  candidatasFemininas: number;
  candidatosMasculinos: number;
}

interface CandidatesByLocal {
  [key: string]: number;
}

interface JuriesByDisciplineAndLocal {
  [discipline: string]: {
    [local: string]: Jury[];
  };
}

// Mock data for fallback
const mockFullCandidates: FullCandidate[] = [
  {
    numeroCandidato: '2024001',
    nomeCompleto: 'Maria João',
    genero: 'Feminino',
    idade: 19,
    telemovel: '841234567',
    localExame: 'Nampula',
    curso1: 'Medicina',
    disciplinas1: 'Matemática, Fisiologia',
    curso2: 'Farmácia',
    disciplinas2: 'Matemática, Farmacologia',
    provincia: 'Nampula',
    distrito: 'Nampula Cidade'
  },
  {
    numeroCandidato: '2024002',
    nomeCompleto: 'Carlos Alberto',
    genero: 'Masculino',
    idade: 21,
    telemovel: '842345678',
    localExame: 'Pemba',
    curso1: 'Engenharia Informática',
    disciplinas1: 'Matemática, Programação',
    provincia: 'Cabo Delgado',
    distrito: 'Pemba'
  }
];

const mockJuryCandidates: JuryCandidate[] = [
  {
    numeroCandidato: '2024001',
    nomeCompleto: 'Maria João',
    genero: 'Feminino',
    idade: 19,
    telemovel: '841234567',
    localExame: 'Nampula',
    provincia: 'Nampula',
    disciplinas: 'Matemática, Fisiologia, Farmacologia'
  },
  {
    numeroCandidato: '2024002',
    nomeCompleto: 'Carlos Alberto',
    genero: 'Masculino',
    idade: 21,
    telemovel: '842345678',
    localExame: 'Pemba',
    provincia: 'Cabo Delgado',
    disciplinas: 'Matemática, Programação'
  }
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocal, setSelectedLocal] = useState('');
  const [juriesSelectedLocal, setJuriesSelectedLocal] = useState('');
  const [activeView, setActiveView] = useState<'dashboard' | 'candidates' | 'juries'>('dashboard');
  const [stats, setStats] = useState<Stats | null>(null);
  const [candidates, setCandidates] = useState<FullCandidate[]>([]);
  const [candidatesByLocal, setCandidatesByLocal] = useState<CandidatesByLocal>({});
  const [juriesByDisciplineAndLocal, setJuriesByDisciplineAndLocal] = useState<JuriesByDisciplineAndLocal>({});

  // Fetch statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/admin/stats');
        if (!response.ok) throw new Error('Erro ao carregar estatísticas');
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        alert('Erro ao carregar estatísticas. Tente novamente mais tarde.');
      }
    };
    fetchStats();
  }, []);

  // Fetch candidates from API
  const fetchCandidates = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/admin/candidates');
      if (!response.ok) throw new Error('Erro ao carregar candidatos');
      const data = await response.json();
      console.log('Candidatos carregados:', data);
      setCandidates(data);
    } catch (error) {
      console.error('Erro ao buscar candidatos:', error);
      setCandidates(mockFullCandidates);
    }
  };

  useEffect(() => {
    if (activeView === 'candidates') {
      fetchCandidates();
    }
  }, [activeView]);

  // Fetch candidates by local
  useEffect(() => {
    const fetchCandidatesByLocal = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/admin/stats/by-local');
        if (!response.ok) throw new Error('Erro ao carregar candidatos por local');
        const data = await response.json();
        setCandidatesByLocal(data);
      } catch (error) {
        console.error('Erro ao buscar candidatos por local:', error);
        alert('Erro ao carregar candidatos por local. Tente novamente mais tarde.');
      }
    };
    fetchCandidatesByLocal();
  }, []);

  // Fetch juries by discipline and local
  useEffect(() => {
    const fetchJuriesByDisciplineAndLocal = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/admin/juries/by-discipline-and-local');
        if (!response.ok) throw new Error('Erro ao carregar juris por disciplina e local');
        const data = await response.json();
        setJuriesByDisciplineAndLocal(data);
      } catch (error) {
        console.error('Erro ao buscar juris por disciplina e local:', error);
        alert('Erro ao carregar juris por disciplina e local. Tente novamente mais tarde.');
      }
    };
    if (activeView === 'juries') {
      fetchJuriesByDisciplineAndLocal();
    }
  }, [activeView]);

  // Fetch candidates by local exame for table view
  const fetchCandidatesByLocalExame = async (local: string) => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/candidates/by-local?localExame=${encodeURIComponent(local)}`);
      if (!response.ok) throw new Error('Erro ao carregar candidatos por local');
      const data = await response.json();
      setCandidates(data);
      setSelectedLocal(local);
      setActiveView('candidates');
    } catch (error) {
      console.error('Erro ao buscar candidatos por local:', error);
      alert('Erro ao carregar candidatos por local. Tente novamente mais tarde.');
    }
  };

  // Estatísticas
  const totalCandidatos = stats?.totalCandidatos || 0;
  const masculinos = stats?.candidatosMasculinos || 0;
  const femininos = stats?.candidatasFemininas || 0;

  // Locais únicos
  const locaisExame = Object.keys(candidatesByLocal).length > 0 ? Object.keys(candidatesByLocal) : [...new Set(candidates.map(c => c.localExame))];

  // Locais únicos para juris
  const juriesLocais = new Set<string>();
  for (const locals of Object.values(juriesByDisciplineAndLocal)) {
    for (const local of Object.keys(locals)) {
      if (!local.startsWith('Nota_')) juriesLocais.add(local);
    }
  }
  const juriesLocaisArray = Array.from(juriesLocais);

  // Filtrar candidatos
  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.nomeCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.numeroCandidato.includes(searchTerm);
    const matchesLocal = !selectedLocal || candidate.localExame === selectedLocal;
    return matchesSearch && matchesLocal;
  });

  // Filtrar juris por local
  const filteredJuries: JuriesByDisciplineAndLocal = {};
  for (const [discipline, locals] of Object.entries(juriesByDisciplineAndLocal)) {
    if (discipline === 'Notas') {
      filteredJuries[discipline] = locals;
      continue;
    }
    const filteredLocals: { [key: string]: Jury[] } = {};
    for (const [local, juries] of Object.entries(locals)) {
      if (!juriesSelectedLocal || local === juriesSelectedLocal) {
        filteredLocals[local] = juries;
      }
    }
    if (Object.keys(filteredLocals).length > 0) {
      filteredJuries[discipline] = filteredLocals;
    }
  }

  const handlePrint = (local?: string) => {
    const candidatesToPrint = local ? candidates.filter(c => c.localExame === local) : filteredCandidates;
    if (candidatesToPrint.length === 0) {
      alert('Nenhum candidato encontrado para este local.');
      return;
    }

    const printContent = `
      <html>
        <head>
          <title>Lista de Candidatos - Unilúrio</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h1 { color: #1e40af; margin: 0; }
            .header h2 { color: #64748b; margin: 5px 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #1e40af; color: white; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Universidade Lúrio</h1>
            <h2>Lista de Candidatos ${local ? `- ${local}` : ''}</h2>
            <p>Data de Impressão: ${new Date().toLocaleDateString('pt-MZ')}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Nº Candidato</th>
                <th>Nome Completo</th>
                <th>Gênero</th>
                <th>Idade</th>
                <th>Telemóvel</th>
                <th>Local de Exame</th>
                <th>1º Curso, Disciplinas</th>
                <th>2º Curso, Disciplinas</th>
                <th>Província</th>
                <th>Distrito</th>
              </tr>
            </thead>
            <tbody>
              ${candidatesToPrint.map(c => `
                <tr>
                  <td>${c.numeroCandidato}</td>
                  <td>${c.nomeCompleto}</td>
                  <td>${c.genero}</td>
                  <td>${c.idade}</td>
                  <td>${c.telemovel}</td>
                  <td>${c.localExame}</td>
                  <td>${c.curso1}, ${c.disciplinas1}</td>
                  <td>${c.curso2 || 'N/A'}, ${c.disciplinas2 || 'N/A'}</td>
                  <td>${c.provincia}</td>
                  <td>${c.distrito}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="footer">
            <p>Total de candidatos: ${candidatesToPrint.length}</p>
            <p>© 2025 Unilúrio - Sistema de Pré-Inscrição</p>
          </div>
        </body>
      </html>
    `;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handlePrintJury = (discipline: string, local: string, jury: Jury) => {
    if (jury.juryName.startsWith('Nota')) {
      return; // Skip printing for note entries
    }

    const printContent = `
      <html>
        <head>
          <title>Lista de Juris - ${discipline} - ${local} - ${jury.juryName} - Unilúrio</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h1 { color: #1e40af; margin: 0; }
            .header h2 { color: #64748b; margin: 5px 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #1e40af; color: white; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Universidade Lúrio</h1>
            <h2>Lista de Juris - ${discipline} - ${local} - ${jury.juryName}</h2>
            <p>Data de Impressão: ${new Date().toLocaleDateString('pt-MZ')}</p>
            <p>Total de Cadeiras: ${jury.totalSeats}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Nº Candidato</th>
                <th>Nome Completo</th>
                <th>Gênero</th>
                <th>Idade</th>
                <th>Telemóvel</th>
                <th>Local de Exame</th>
                <th>Província</th>
                <th>Disciplinas</th>
              </tr>
            </thead>
            <tbody>
              ${jury.candidates.map(c => `
                <tr>
                  <td>${c.numeroCandidato}</td>
                  <td>${c.nomeCompleto}</td>
                  <td>${c.genero}</td>
                  <td>${c.idade}</td>
                  <td>${c.telemovel}</td>
                  <td>${c.localExame}</td>
                  <td>${c.provincia}</td>
                  <td>${c.disciplinas}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="footer">
            <p>Total de candidatos neste juri: ${jury.candidates.length}</p>
            <p>© 2025 Unilúrio - Sistema de Pré-Inscrição</p>
          </div>
        </body>
      </html>
    `;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }
  };

  // Função para mudar para a view de candidatos e recarregar dados
  const handleViewCandidates = async () => {
    await fetchCandidates();
    setActiveView('candidates');
  };

  // Função para mudar para a view de juris e recarregar dados
  const handleViewJuries = async () => {
    setActiveView('juries');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveView('dashboard')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeView === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <BarChart3 className="w-4 h-4 inline mr-2" />
              Dashboard
            </button>
            <button
              onClick={handleViewCandidates}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeView === 'candidates'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Candidatos
            </button>
            <button
              onClick={handleViewJuries}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeView === 'juries'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Gavel className="w-4 h-4 inline mr-2" />
              Juris
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeView === 'dashboard' && (
          <div className="space-y-8">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-blue-100">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total de Candidatos</p>
                    <p className="text-2xl font-bold text-gray-900">{totalCandidatos}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-pink-100">
                    <UserCheck className="w-8 h-8 text-pink-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Candidatas Femininas</p>
                    <p className="text-2xl font-bold text-gray-900">{femininos}</p>
                    <p className="text-xs text-gray-500">{totalCandidatos > 0 ? ((femininos/totalCandidatos)*100).toFixed(1) : 0}%</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-full bg-blue-100">
                    <UserCheck className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Candidatos Masculinos</p>
                    <p className="text-2xl font-bold text-gray-900">{masculinos}</p>
                    <p className="text-xs text-gray-500">{totalCandidatos > 0 ? ((masculinos/totalCandidatos)*100).toFixed(1) : 0}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts and Local Statistics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Gender Distribution */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  Distribuição por Género
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Masculino</span>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-200 rounded-full h-3 mr-3">
                        <div 
                          className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${totalCandidatos > 0 ? (masculinos/totalCandidatos)*100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{masculinos}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Feminino</span>
                    <div className="flex items-center">
                      <div className="w-32 bg-gray-200 rounded-full h-3 mr-3">
                        <div 
                          className="bg-pink-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${totalCandidatos > 0 ? (femininos/totalCandidatos)*100 : 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{femininos}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Exam Locations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Candidatos por Local de Exame
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {locaisExame.map((local, index) => {
                  const count = candidatesByLocal[local] || candidates.filter(c => c.localExame === local).length;
                  return (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-800 text-sm">{local}</h4>
                        <span className="text-lg font-bold text-blue-600">{count}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="w-full bg-gray-200 rounded-full h-2 mr-3">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${totalCandidatos > 0 ? (count/totalCandidatos)*100 : 0}%` }}
                          ></div>
                        </div>
                        <button
                          onClick={() => fetchCandidatesByLocalExame(local)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          title="Ver lista de candidatos deste local"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Ações Rápidas</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => handlePrint()}
                  className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Printer className="w-5 h-5 mr-2" />
                  Imprimir Todos os Candidatos
                </button>
                <button
                  onClick={handleViewCandidates}
                  className="flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Ver Lista
                </button>
                <button
                  onClick={handleViewJuries}
                  className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <Gavel className="w-5 h-5 mr-2" />
                  Ver Juris
                </button>
              </div>
            </div>
          </div>
        )}

        {activeView === 'candidates' && (
          <div className="space-y-6">
            {/* Back Button */}
            <div className="flex justify-start">
              <button
                onClick={() => setActiveView('dashboard')}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Voltar ao Dashboard
              </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filtros e Pesquisa
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pesquisar</label>
                  <div className="relative">
                    <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Nome ou número de candidato..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Local de Exame</label>
                  <select
                    value={selectedLocal}
                    onChange={(e) => setSelectedLocal(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="">Todos os locais</option>
                    {locaisExame.map((local, index) => (
                      <option key={index} value={local}>{local}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Results Summary */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center justify-between">
                <p className="text-gray-600">
                  Mostrando {filteredCandidates.length} de {totalCandidatos} candidatos
                </p>
                <div className="space-x-4">
                  <button
                    onClick={() => handlePrint()}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    Imprimir Lista
                  </button>
                </div>
              </div>
            </div>

            {/* Candidates Table */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Nº Candidato</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Nome Completo</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Gênero</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Idade</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Telemóvel</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Local de Exame</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">1º Curso, Disciplinas</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">2º Curso, Disciplinas</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Província</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Distrito</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredCandidates.map((candidate, index) => (
                      <tr key={candidate.numeroCandidato} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {candidate.numeroCandidato}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {candidate.nomeCompleto}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            candidate.genero === 'Feminino' 
                              ? 'bg-pink-100 text-pink-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {candidate.genero}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.idade}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.telemovel}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.localExame}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.curso1}, {candidate.disciplinas1}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.curso2 || 'N/A'}, {candidate.disciplinas2 || 'N/A'}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.provincia}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.distrito}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeView === 'juries' && (
          <div className="space-y-6">
            {/* Back Button */}
            <div className="flex justify-start">
              <button
                onClick={() => setActiveView('dashboard')}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Voltar ao Dashboard
              </button>
            </div>

            {/* Filter by Local */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                Filtrar Juris por Local de Exame
              </h3>
              <div className="relative">
                <select
                  value={juriesSelectedLocal}
                  onChange={(e) => setJuriesSelectedLocal(e.target.value)}
                  className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="">Todos os locais</option>
                  {juriesLocaisArray.map((local, index) => (
                    <option key={index} value={local}>{local}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Jury Lists */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <Gavel className="w-5 h-5 mr-2" />
                Listas de Juris por Disciplina e Local de Exame
              </h3>
              {Object.keys(filteredJuries).length === 0 && (
                <p className="text-gray-600">Nenhum juri encontrado para o filtro selecionado.</p>
              )}
              {Object.keys(filteredJuries).map((discipline, index) => (
                <div key={index} className="mb-8">
                  <h4 className="text-xl font-semibold text-gray-800 mb-4">{discipline}</h4>
                  {Object.keys(filteredJuries[discipline]).map((local, localIndex) => (
                    <div key={localIndex} className="mb-6">
                      <h5 className="text-lg font-medium text-gray-700 mb-3">{local}</h5>
                      {filteredJuries[discipline][local].map((jury, juryIndex) => (
                        <div key={juryIndex} className="border border-gray-200 rounded-lg p-4 mb-4">
                          {jury.juryName.startsWith('Nota') ? (
                            <p className="text-sm text-gray-600 italic">{jury.juryName}</p>
                          ) : (
                            <>
                              <div className="flex items-center justify-between mb-3">
                                <h6 className="font-semibold text-gray-800">{jury.juryName}</h6>
                                <div className="flex items-center space-x-4">
                                  <span className="text-sm font-semibold text-blue-600">
                                    {jury.candidates.length} candidatos
                                  </span>
                                  <button
                                    onClick={() => handlePrintJury(discipline, local, jury)}
                                    className="text-blue-600 hover:text-blue-800 transition-colors"
                                    title={`Imprimir ${jury.juryName} de ${discipline} em ${local}`}
                                  >
                                    <Printer className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                              <div className="overflow-x-auto">
                                <table className="w-full min-w-[800px]">
                                  <thead className="bg-blue-900 text-white">
                                    <tr>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Nº Candidato</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Nome Completo</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Gênero</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Idade</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Telemóvel</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Local de Exame</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Província</th>
                                      <th className="px-6 py-4 text-left text-sm font-semibold">Disciplinas</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-gray-200">
                                    {jury.candidates.map((candidate, candidateIndex) => (
                                      <tr key={candidate.numeroCandidato} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                          {candidate.numeroCandidato}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                          {candidate.nomeCompleto}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                            candidate.genero === 'Feminino' 
                                              ? 'bg-pink-100 text-pink-800' 
                                              : 'bg-blue-100 text-blue-800'
                                          }`}>
                                            {candidate.genero}
                                          </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.idade}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.telemovel}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.localExame}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.provincia}</td>
                                        <td className="px-6 py-4 text-sm text-gray-900">{candidate.disciplinas}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;