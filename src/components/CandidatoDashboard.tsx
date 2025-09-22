// Adjusted CandidatoDashboardPage
// No major changes needed here, as it already fetches data and has the edit button calling onNavigateToPreRegistration.
// Assuming the parent component handles navigation to the form for editing.

import React, { useEffect, useState } from "react";
import { CreditCard, Barcode, User, GraduationCap, BookOpen, LogOut } from "lucide-react";

type Curso = { id: number; nome: string; disciplinas: string[] };
type Candidato = {
  numeroInscricao: string;
  nome: string;
  apelido?: string;
  telemovel?: string;
  cursos: Curso[];
};

interface DashboardProps {
  onNavigateToPreRegistration: () => void;
  onLogout: () => void;
}

const CandidatoDashboardPage: React.FC<DashboardProps> = ({
  onNavigateToPreRegistration,
  onNavigateToEditData,
  onLogout,
}) => {
  const [candidato, setCandidato] = useState<Candidato | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCandidato = async () => {
      try {
        // Supondo que o numeroInscricao esteja armazenado no localStorage após o login
        const numeroInscricao = localStorage.getItem("numeroInscricao");
        if (!numeroInscricao) {
          throw new Error("Número de inscrição não encontrado. Faça login novamente.");
        }

        const response = await fetch(`http://localhost:8080/api/candidatos/${numeroInscricao}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Erro ao buscar dados do candidato.");
        }

        const data = await response.json();
        // Ajustar o formato dos dados para corresponder ao esperado pelo frontend
        const formattedCandidato: Candidato = {
          numeroInscricao: data.numeroInscricao,
          nome: data.nome,
          apelido: data.apelido,
          telemovel: data.telemovel,
          cursos: data.cursos.map((curso: any) => ({
            id: curso.id,
            nome: curso.nome,
            disciplinas: curso.disciplinas ? curso.disciplinas.map((d: any) => d.nome) : [],
          })),
        };
        setCandidato(formattedCandidato);
      } catch (err) {
        setError((err as Error).message || "Erro ao carregar dados.");
      } finally {
        setLoading(false);
      }
    };

    fetchCandidato();
  }, []);

  if (loading) return <p className="text-center mt-20">Carregando dados...</p>;
  if (error || !candidato) {
    return <p className="text-center mt-20 text-red-500">{error || "Nenhum dado encontrado. Faça login novamente."}</p>;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 flex justify-center items-center py-12 px-4">
      <div className="w-full max-w-4xl bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-10">
        <h2 className="text-3xl font-extrabold text-center text-blue-700 mb-10">
          Informações do Candidato
        </h2>

        {/* Botão Sair */}
        <div className="flex justify-between mb-6">
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold shadow"
          >
            <LogOut className="w-5 h-5" /> Sair
          </button>
        </div>

        {/* Dados Pessoais */}
        <section className="mb-8 grid grid-cols-2 gap-6">
          <div className="p-4 rounded-xl bg-white shadow-md border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-blue-600">
              <User className="w-5 h-5" /> Nome
            </div>
            <p className="text-lg font-semibold">{candidato.nome} {candidato.apelido}</p>
          </div>
          <div className="p-4 rounded-xl bg-white shadow-md border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-purple-600">
              <GraduationCap className="w-5 h-5" /> Código do Candidato
            </div>
            <p className="text-lg font-mono font-semibold">{candidato.numeroInscricao}</p>
          </div>
        </section>

        {/* Cursos e Disciplinas */}
        <section className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      
          {candidato.cursos.map((curso) => (
            <div
              key={curso.id}
              className="p-4 rounded-xl bg-white shadow-md border border-gray-100"
            >
              <div className="flex items-center gap-2 mb-2 text-green-600">
                 {curso.nome}
              </div>
              <h4 className="text-sm font-semibold text-gray-600 mb-2">Disciplinas de Exame</h4>
              <ul className="list-disc list-inside text-gray-800">
                {(curso.disciplinas || []).map((disciplina, i) => (
                  <li key={i}>{disciplina}</li>
                ))}
                {(!curso.disciplinas || curso.disciplinas.length === 0) && (
                  <li className="text-gray-500">Nenhuma disciplina associada</li>
                )}
              </ul>
            </div>
          ))}
          {candidato.cursos.length === 0 && (
            <div className="p-4 rounded-xl bg-white shadow-md border border-gray-100 text-center">
              <p className="text-gray-500">Nenhum curso selecionado</p>
            </div>
          )}
        </section>

        {/* Dados bancários estáticos */}
        <section className="p-6 rounded-2xl bg-white shadow-md border border-gray-200 mb-8 text-gray-800">
          <h3 className="text-xl font-bold mb-6 text-center text-blue-700"> Dados Bancários</h3>
          <div className="grid grid-cols-2 gap-6 text-center">
            <div className="flex flex-col items-center">
              <CreditCard className="w-10 h-10 mb-2 text-blue-600" />
              <span className="text-sm text-gray-500">Entidade</span>
              <span className="text-2xl font-mono font-bold text-gray-900">12345</span>
            </div>
            <div className="flex flex-col items-center">
              <Barcode className="w-10 h-10 mb-2 text-purple-600" />
              <span className="text-sm text-gray-500">Referência</span>
              <span className="text-2xl font-mono font-bold text-gray-900">987654321</span>
            </div>
          </div>
        </section>

        {/* Botão Editar Dados */}
        <button
            onClick={onNavigateToEditData} // Mudança aqui
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-semibold text-white shadow-xl hover:opacity-90 transition flex items-center gap-2"
          >
            Editar Dados
          </button>
      </div>
    </div>
  );
};

export default CandidatoDashboardPage;