import React, { useState, useEffect } from 'react';
import { User, FileText, GraduationCap, Upload, X, ArrowLeft,Lock,AlertCircle } from 'lucide-react';


interface FormData {
  pessoais: {
    apelido: string;
    nomes: string;
    nomePai: string;
    nomeMae: string;
    genero: string;
    EstadoCivil: string;
    dataNascimento: string;
    paisNascimento: string;
    provinciaNascimento: string;
    distritoNascimento: string;
    provinciaResidencia: string;
    localdeRealizacaodoExame: string;
  };
  documentos: {
    tipoDocumento: string;
    numeroDocumento: string;
    dataValidacao: string;
    nuit: string;
    telemovel: string;
    formacaoNecessaria: string;
    anoConclusao: string;
    provinciaEscola: string;
    escolaPreUniversitaria: string;
    arquivos: File[];
  };
  cursos: {
    primeiroCurso: string;
    segundoCurso: string;
    senha: string;
    confirmarSenha: string; // Novo campo adicionado
  };
}

// Interface atualizada para incluir formacaoNecessaria
interface Curso {
  id: number;
  nome: string;
  formacaoNecessaria?: string;
  disciplinas: { id: number; nome: string }[];
}

interface ValidationErrors {
  pessoais: { [key: string]: string };
  documentos: { [key: string]: string };
  cursos: { [key: string]: string };
}

const paises = [
  'Moçambique',
  'África do Sul',
  'Angola',
  'Brasil',
  'Portugal',
  'Outro'
];

const provinciasDistritos = {
  'Maputo Cidade': ['KaMpfumo', 'Nlhamankulu', 'KaMaxakeni', 'KaMavota', 'KaTembe'],
  'Maputo Província': ['Boane', 'Magude', 'Manhiça', 'Marracuene', 'Matola', 'Moamba', 'Namaacha'],
  'Gaza': ['Bilene', 'Chibuto', 'Chicualacuala', 'Chigubo', 'Chókwè', 'Guijá', 'Limpopo', 'Manjacaze', 'Massangena', 'Massingir', 'Xai-Xai'],
  'Inhambane': ['Funhalouro', 'Govuro', 'Homoíne', 'Inharrime', 'Inhassoro', 'Jangamo', 'Massinga', 'Maxixe', 'Morrumbene', 'Panda', 'Vilanculos', 'Zavala'],
  'Sofala': ['Beira', 'Búzi', 'Caia', 'Chemba', 'Cheringoma', 'Chibabava', 'Dondo', 'Gorongosa', 'Machanga', 'Maríngue', 'Muanza', 'Nhamatanda'],
  'Manica': ['Báruè', 'Chimoio', 'Gondola', 'Guro', 'Machaze', 'Macossa', 'Manica', 'Mossurize', 'Sussundenga', 'Tambara', 'Vanduzi'],
  'Tete': ['Angónia', 'Cahora-Bassa', 'Changara', 'Chifunde', 'Chiúta', 'Dôa', 'Macanga', 'Magoé', 'Marara', 'Moatize', 'Mutarara', 'Tete', 'Tsangano', 'Zumbo'],
  'Zambézia': ['Alto Molócuè', 'Chinde', 'Derre', 'Gilé', 'Gurúè', 'Ile', 'Inhassunge', 'Lugela', 'Maganja da Costa', 'Milange', 'Mocuba', 'Mocubela', 'Molumbo', 'Mopeia', 'Morrumbala', 'Namacurra', 'Namarrói', 'Nicoadala', 'Pebane', 'Quelimane'],
  'Nampula': ['Angoche', 'Eráti', 'Ilha de Moçambique', 'Lalaua', 'Larde', 'Liúpo', 'Malema', 'Meconta', 'Mecubúri', 'Memba', 'Mogincual', 'Mogovolas', 'Moma', 'Monapo', 'Mossuril', 'Muecate', 'Murrupula', 'Nacala-a-Velha', 'Nacala Porto', 'Nacarôa', 'Nampula', 'Rapale', 'Ribaué'],
  'Cabo Delgado': ['Ancuabe', 'Balama', 'Chiúre', 'Ibo', 'Macomia', 'Mecúfi', 'Meluco', 'Mocímboa da Praia', 'Montepuez', 'Mueda', 'Muidumbe', 'Namuno', 'Nangade', 'Palma', 'Pemba', 'Quissanga'],
  'Niassa': ['Chimbonila', 'Cuamba', 'Lago', 'Lichinga', 'Majune', 'Mandimba', 'Marrupa', 'Maúa', 'Mavago', 'Mecanhelas', 'Mecula', 'Metarica', 'Muembe', "N'gauma", 'Nipepe', 'Sanga']
};

const capitaisProvinciais = {
  'Maputo Cidade': ['Maputo'],
  'Maputo Província': ['Matola'],
  'Gaza': ['Xai-Xai'],
  'Inhambane': ['Inhambane'],
  'Sofala': ['Beira'],
  'Manica': ['Chimoio'],
  'Tete': ['Tete'],
  'Zambézia': ['Quelimane'],
  'Nampula': ['Nampula'],
  'Cabo Delgado': ['Pemba'],
  'Niassa': ['Lichinga']
};

// Fallback para formações necessárias
const niveisFormacaoFallback = [
  '12ª Classe do SNE com Biologia no Certificado do Curso de Ensino Técnico Médio do Ramo Equivalente',
  '12ª Classe do SNE com Física no Certificado do Curso de Ensino Técnico Médio do Ramo Equivalente',
  '12ª Classe do SNE com Desenho e Matemática no Certificado do Curso de Ensino Técnico Médio do Ramo Equivalente',
  '12ª Classe do SNE com Matemática no Certificado do Curso de Ensino Técnico Médio do Ramo Equivalente',
  '12ª Classe do SNE com Matemática, Física e Desenho no Certificado do Curso de Ensino Técnico Médio Equivalente',
  '12ª Classe do SNE com Matemática e Química no Certificado do Curso de Ensino Técnico Médio do Ramo Equivalente',
  '12ª Classe do SNE com Biologia e Química no Certificado do Curso de Ensino Técnico Médio do Ramo Equivalente',
  '12ª Classe do SNE (ou Curso Técnico Médio do Ramo Equivalente)'
];

function PreRegistrationForm({ 
  onNavigateToLogin 
}: { 
  onNavigateToLogin: () => void; 
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [numeroInscricao, setNumeroInscricao] = useState('');
  const [password, setPassword] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [helpFeedback, setHelpFeedback] = useState<boolean | null>(null);
  const [cursosDisponiveis, setCursosDisponiveis] = useState<Curso[]>([]);
  const [formacoesNecessarias, setFormacoesNecessarias] = useState<string[]>([]);
  const [loadingFormacoes, setLoadingFormacoes] = useState(false);
  const [loadingCursos, setLoadingCursos] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({
    pessoais: {},
    documentos: {},
    cursos: {}
  });

  const [formData, setFormData] = useState<FormData>({
  pessoais: {
    apelido: '',
    nomes: '',
    nomePai: '',
    nomeMae: '',
    genero: '',
    EstadoCivil: '',
    dataNascimento: '',
    paisNascimento: '',
    provinciaNascimento: '',
    distritoNascimento: '',
    provinciaResidencia: '',
    localdeRealizacaodoExame: ''
  },
  documentos: {
    tipoDocumento: '',
    numeroDocumento: '',
    dataValidacao: '',
    nuit: '',
    telemovel: '',
    formacaoNecessaria: '',
    anoConclusao: '',
    provinciaEscola: '',
    escolaPreUniversitaria: '',
    arquivos: []
  },
  cursos: {
    primeiroCurso: '',
    segundoCurso: '',
    senha: '',
    confirmarSenha: '' // Novo campo adicionado
  }
});

  const handleBackToLogin = () => {
    onNavigateToLogin(); 
  };

  // Carregar formações necessárias do backend ao iniciar
  useEffect(() => {
    const fetchFormacoes = async () => {
      try {
        setLoadingFormacoes(true);
        const response = await fetch('http://localhost:8080/api/formacoes-necessarias');
        if (!response.ok) throw new Error('Erro ao carregar formações');
        const data = await response.json();
        setFormacoesNecessarias(data);
      } catch (error) {
        console.error('Erro ao carregar formações:', error);
        // Fallback para formações locais
        console.log('Usando formações locais como fallback');
        setFormacoesNecessarias(niveisFormacaoFallback);
      } finally {
        setLoadingFormacoes(false);
      }
    };
    fetchFormacoes();
  }, []);

  // Carregar cursos baseado na formação necessária
  useEffect(() => {
    const fetchCursos = async () => {
      if (!formData.documentos.formacaoNecessaria) {
        // Se não há formação selecionada, carregar todos os cursos
        try {
          setLoadingCursos(true);
          const response = await fetch('http://localhost:8080/api/cursos');
          if (!response.ok) throw new Error('Erro ao carregar cursos');
          const data = await response.json();
          setCursosDisponiveis(data);
        } catch (error) {
          console.error('Erro ao carregar todos os cursos:', error);
          setCursosDisponiveis([]);
        } finally {
          setLoadingCursos(false);
        }
        return;
      }

      try {
        setLoadingCursos(true);
        const response = await fetch(
          `http://localhost:8080/api/cursos/por-formacao?formacaoNecessaria=${encodeURIComponent(formData.documentos.formacaoNecessaria)}`
        );
        if (!response.ok) throw new Error('Erro ao carregar cursos por formação');
        const data = await response.json();
        setCursosDisponiveis(data);
        
        // Limpar seleções de curso se a formação mudou
        setFormData(prev => ({
          ...prev,
          cursos: {
            primeiroCurso: '',
            segundoCurso: '',
            senha: '',
            confirmarSenha: ''
          }
        }));
        setErrors(prev => ({ ...prev, cursos: {} }));
      } catch (error) {
        console.error('Erro ao carregar cursos por formação:', error);
        // Fallback: carregar todos os cursos
        try {
          const fallbackResponse = await fetch('http://localhost:8080/api/cursos');
          const fallbackData = await fallbackResponse.json();
          setCursosDisponiveis(fallbackData);
        } catch (fallbackError) {
          console.error('Erro no fallback:', fallbackError);
          setCursosDisponiveis([]);
        }
      } finally {
        setLoadingCursos(false);
      }
    };

    fetchCursos();
  }, [formData.documentos.formacaoNecessaria]);

  const tabs = [
    { id: 0, name: 'Dados Pessoais', icon: User },
    { id: 1, name: 'Documentos', icon: FileText },
    { id: 2, name: 'Cursos', icon: GraduationCap }
  ];
const validateField = (section: keyof FormData, field: string, value: string) => {
  const newErrors = { ...errors, [section]: { ...errors[section] } };

  if (!value.trim()) {
    newErrors[section][field] = 'Este campo é obrigatório.';
  } else {
    delete newErrors[section][field];
  }

  // Validações específicas
  if (section === 'documentos' && field === 'numeroDocumento' && formData.documentos.tipoDocumento === 'bi') {
    if (value.length !== 12) {
      newErrors.documentos.numeroDocumento = 'O número do BI deve ter exatamente 12 caracteres.';
    } else {
      delete newErrors.documentos.numeroDocumento;
    }
  }

  if (section === 'documentos' && field === 'anoConclusao') {
    const year = parseInt(value);
    const currentYear = new Date().getFullYear();
    if (isNaN(year) || year < 1990 || year > currentYear) {
      newErrors.documentos.anoConclusao = `O ano deve estar entre 1990 e ${currentYear}.`;
    } else {
      delete newErrors.documentos.anoConclusao;
    }
  }

  if (section === 'documentos' && field === 'telemovel') {
    const phoneRegex = /^\+258[0-9]{9}$/;
    if (!phoneRegex.test(value)) {
      newErrors.documentos.telemovel = 'O telemóvel deve estar no formato +258XXXXXXXXX.';
    } else {
      delete newErrors.documentos.telemovel;
    }
  }

  // Validações para senha
  if (section === 'cursos' && field === 'senha') {
    if (value.length < 6) {
      newErrors.cursos.senha = 'A senha deve ter pelo menos 6 caracteres.';
    } else {
      delete newErrors.cursos.senha;
    }
  }

  // Validações para confirmar senha
  if (section === 'cursos' && field === 'confirmarSenha') {
    if (value.length < 6) {
      newErrors.cursos.confirmarSenha = 'A confirmação deve ter pelo menos 6 caracteres.';
    } else if (value !== formData.cursos.senha) {
      newErrors.cursos.confirmarSenha = 'As senhas não coincidem.';
    } else {
      delete newErrors.cursos.confirmarSenha;
    }
  }

  setErrors(newErrors);
  return Object.keys(newErrors[section]).length === 0;
};

 const handleInputChange = (section: keyof FormData, field: string, value: string) => {
  setFormData(prev => ({
    ...prev,
    [section]: {
      ...prev[section],
      [field]: value
    }
  }));
  validateField(section, field, value);

  // Validação adicional para confirmar senha quando a senha principal muda
  if (section === 'cursos' && field === 'senha' && value !== formData.cursos.confirmarSenha) {
    validateField('cursos', 'confirmarSenha', formData.cursos.confirmarSenha);
  }

  if (section === 'pessoais' && field === 'provinciaNascimento') {
    setFormData(prev => ({
      ...prev,
      pessoais: {
        ...prev.pessoais,
        distritoNascimento: ''
      }
    }));
    setErrors(prev => ({ ...prev, pessoais: { ...prev.pessoais, distritoNascimento: '' } }));
  }
  if (section === 'pessoais' && field === 'provinciaResidencia') {
    setFormData(prev => ({
      ...prev,
      pessoais: {
        ...prev.pessoais,
        distritoResidencia: ''
      }
    }));
    setErrors(prev => ({ ...prev, pessoais: { ...prev.pessoais, distritoResidencia: '' } }));
  }
};
  const handleFileUpload = (files: FileList | null, isNuit: boolean = false) => {
    if (files) {
      const newFiles = Array.from(files).filter(file => {
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
        const maxSize = 3 * 1024 * 1024; // 3MB
        return validTypes.includes(file.type) && file.size <= maxSize;
      });

      setFormData(prev => {
        const updatedArquivos = [...prev.documentos.arquivos];
        if (isNuit && newFiles.length > 0) {
          updatedArquivos[0] = newFiles[0];
        } else if (!isNuit) {
          updatedArquivos.push(...newFiles.slice(0, 4));
        }
        return {
          ...prev,
          documentos: {
            ...prev.documentos,
            arquivos: updatedArquivos
          }
        };
      });

      setErrors(prev => ({
        ...prev,
        documentos: {
          ...prev.documentos,
          arquivos: newFiles.length > 0 ? '' : 'O arquivo NUIT é obrigatório.'
        }
      }));
    }
  };
const validateTab = (tabId: number) => {
  const newErrors: ValidationErrors = { pessoais: {}, documentos: {}, cursos: {} };
  let isValid = true;

  if (tabId === 0) {
    const fields = [
      'apelido', 'nomes', 'genero', 'EstadoCivil', 'dataNascimento',
      'paisNascimento', 'provinciaNascimento', 'distritoNascimento',
      'provinciaResidencia', 'localdeRealizacaodoExame'
    ];
    fields.forEach(field => {
      if (!formData.pessoais[field as keyof FormData['pessoais']].trim()) {
        newErrors.pessoais[field] = 'Este campo é obrigatório.';
        isValid = false;
      }
    });
  } else if (tabId === 1) {
    const fields = [
      'tipoDocumento', 'numeroDocumento', 'dataValidacao', 'telemovel',
      'formacaoNecessaria', 'anoConclusao', 'provinciaEscola', 'escolaPreUniversitaria'
    ];
    fields.forEach(field => {
      const value = formData.documentos[field as keyof FormData['documentos']];
      if (typeof value === 'string' && !value.trim()) {
        newErrors.documentos[field] = 'Este campo é obrigatório.';
        isValid = false;
      }
    });
    if (formData.documentos.tipoDocumento === 'bi' && formData.documentos.numeroDocumento.length !== 12) {
      newErrors.documentos.numeroDocumento = 'O número do BI deve ter exatamente 12 caracteres.';
      isValid = false;
    }
    if (!formData.documentos.arquivos.length) {
      newErrors.documentos.arquivos = 'O arquivo NUIT é obrigatório.';
      isValid = false;
    }
  } else if (tabId === 2) {
    if (!formData.cursos.primeiroCurso) {
      newErrors.cursos.primeiroCurso = 'O primeiro curso é obrigatório.';
      isValid = false;
    }
    if (!formData.cursos.senha || formData.cursos.senha.length < 6) {
      newErrors.cursos.senha = 'A senha deve ter pelo menos 6 caracteres.';
      isValid = false;
    }
    if (!formData.cursos.confirmarSenha || formData.cursos.confirmarSenha !== formData.cursos.senha) {
      newErrors.cursos.confirmarSenha = 'As senhas não coincidem.';
      isValid = false;
    }
  }

  setErrors(newErrors);
  return isValid;
};

  const handleSubmit = async () => {
  if (!validateTab(0) || !validateTab(1) || !validateTab(2)) {
    alert('Por favor, corrija os erros nos campos obrigatórios antes de submeter.');
    return;
  }

  const payload = new FormData();
  payload.append("apelido", formData.pessoais.apelido);
  payload.append("nome", formData.pessoais.nomes);
  payload.append("nomePai", formData.pessoais.nomePai);
  payload.append("nomeMae", formData.pessoais.nomeMae);
  payload.append("genero", formData.pessoais.genero);
  payload.append("estadoCivil", formData.pessoais.EstadoCivil);
  payload.append("dataNascimento", formData.pessoais.dataNascimento);
  payload.append("paisNascimento", formData.pessoais.paisNascimento);
  payload.append("provinciaNascimento", formData.pessoais.provinciaNascimento);
  payload.append("distritoNascimento", formData.pessoais.distritoNascimento);
  payload.append("provinciaResidencia", formData.pessoais.provinciaResidencia);
  payload.append("localExame", formData.pessoais.localdeRealizacaodoExame);
  payload.append("tipoDocumento", formData.documentos.tipoDocumento);
  payload.append("numeroDocumento", formData.documentos.numeroDocumento);
  payload.append("dataValidacao", formData.documentos.dataValidacao);
  payload.append("telemovel", formData.documentos.telemovel);
  payload.append("formacaoNecessaria", formData.documentos.formacaoNecessaria);
  payload.append("anoConclusao", formData.documentos.anoConclusao);
  payload.append("provinciaEscola", formData.documentos.provinciaEscola);
  payload.append("escolaPreUniversitaria", formData.documentos.escolaPreUniversitaria);

  // Upload de arquivos
  if (formData.documentos.arquivos.length > 0) {
    if (!(formData.documentos.arquivos[0] instanceof File)) {
      alert("O arquivo NUIT não foi carregado corretamente. Tente novamente.");
      return;
    }
    payload.append("nuit", formData.documentos.arquivos[0]);
    for (let i = 1; i < formData.documentos.arquivos.length; i++) {
      if (formData.documentos.arquivos[i] instanceof File) {
        payload.append("outrosDocumentos", formData.documentos.arquivos[i]);
      }
    }
  }

  // Cursos
  if (formData.cursos.primeiroCurso) {
    payload.append("cursosIds", formData.cursos.primeiroCurso);
  }
  if (formData.cursos.segundoCurso && formData.cursos.segundoCurso !== "") {
    payload.append("cursosIds", formData.cursos.segundoCurso);
  }

  // SENHA (apenas a senha principal é enviada)
  if (formData.cursos.senha) {
    payload.append("senha", formData.cursos.senha);
  }

  try {
    const res = await fetch("http://localhost:8080/api/candidatos", {
      method: "POST",
      body: payload,
    });

    if (!res.ok) {
      let errorMessage = "Falha ao submeter formulário.";
      try {
        const errorData = await res.json();
        errorMessage = errorData.message || errorMessage;
      } catch (e) {
        errorMessage = await res.text();
      }
      console.error("Erro do servidor:", errorMessage);
      alert(`Erro: ${errorMessage}`);
      return;
    }

    const data = await res.json();
    setIsSubmitted(true);
    setNumeroInscricao(data.numeroInscricao);
    setPassword('******'); // Senha mascarada por segurança
  } catch (error) {
    console.error("Erro ao submeter formulário:", error);
    alert("Erro ao conectar com o servidor. Verifique se o servidor está ativo e tente novamente.");
  }
};

 const handleCancel = () => {
  if (isSubmitted) {
    setIsSubmitted(false);
    setActiveTab(0);
  } else if (confirm('Tem certeza que deseja cancelar? Todos os dados serão perdidos.')) {
    setFormData({
      pessoais: {
        apelido: '',
        nomes: '',
        nomePai: '',
        nomeMae: '',
        genero: '',
        EstadoCivil: '',
        dataNascimento: '',
        paisNascimento: '',
        provinciaNascimento: '',
        distritoNascimento: '',
        provinciaResidencia: '',
        localdeRealizacaodoExame: ''
      },
      documentos: {
        tipoDocumento: '',
        numeroDocumento: '',
        dataValidacao: '',
        nuit: '',
        telemovel: '',
        formacaoNecessaria: '',
        anoConclusao: '',
        provinciaEscola: '',
        escolaPreUniversitaria: '',
        arquivos: []
      },
      cursos: {
        primeiroCurso: '',
        segundoCurso: '',
        senha: '',
        confirmarSenha: '' // Reset dos dois campos de senha
      }
    });
    setErrors({ pessoais: {}, documentos: {}, cursos: {} });
    setCursosDisponiveis([]);
    setActiveTab(0);
  }
};

  const handleNext = () => {
    if (!validateTab(activeTab)) {
      alert('Por favor, corrija os erros nos campos obrigatórios antes de avançar.');
      return;
    }
    if (activeTab < 2) {
      setActiveTab(activeTab + 1);
    }
  };

  const handlePrevious = () => {
    if (activeTab > 0) {
      setActiveTab(activeTab - 1);
    }
  };

  const handlePrint = async () => {
    if (!isSubmitted || !numeroInscricao) {
      alert('Por favor, submeta o formulário antes de imprimir.');
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/api/candidatos/${numeroInscricao}/print`, {
        method: 'GET',
        headers: {
          'Accept': 'application/pdf',
        },
      });

      if (!response.ok) throw new Error('Erro ao gerar o PDF');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `comprovativo_${numeroInscricao}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Erro ao imprimir:', error);
      alert('Erro ao gerar o comprovativo. Tente novamente mais tarde.');
    }
  };

  const renderDadosPessoais = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Apelido *
          </label>
          <input
            type="text"
            value={formData.pessoais.apelido}
            onChange={(e) => handleInputChange('pessoais', 'apelido', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.apelido ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Digite seu apelido"
          />
          {errors.pessoais.apelido && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.apelido}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nomes *
          </label>
          <input
            type="text"
            value={formData.pessoais.nomes}
            onChange={(e) => handleInputChange('pessoais', 'nomes', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.nomes ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Digite seus nomes"
            disabled={!formData.pessoais.apelido}
          />
          {errors.pessoais.nomes && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.nomes}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nome do Pai
          </label>
          <input
            type="text"
            value={formData.pessoais.nomePai}
            onChange={(e) => handleInputChange('pessoais', 'nomePai', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
            placeholder="Digite o nome do pai"
            disabled={!formData.pessoais.nomes}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nome da Mãe
          </label>
          <input
            type="text"
            value={formData.pessoais.nomeMae}
            onChange={(e) => handleInputChange('pessoais', 'nomeMae', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
            placeholder="Digite o nome da mãe"
            disabled={!formData.pessoais.nomePai}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Género *
          </label>
          <select
            value={formData.pessoais.genero}
            onChange={(e) => handleInputChange('pessoais', 'genero', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.genero ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.nomeMae}
          >
            <option value="">Seleccione o gênero</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
          </select>
          {errors.pessoais.genero && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.genero}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Estado Civil *
          </label>
          <select
            value={formData.pessoais.EstadoCivil}
            onChange={(e) => handleInputChange('pessoais', 'EstadoCivil', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.EstadoCivil ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.genero}
          >
            <option value="">Seleccione o estado civil</option>
            <option value="Solteiro">Solteiro</option>
            <option value="Casado">Casado</option>
          </select>
          {errors.pessoais.EstadoCivil && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.EstadoCivil}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            País de Nascimento *
          </label>
          <select
            value={formData.pessoais.paisNascimento}
            onChange={(e) => handleInputChange('pessoais', 'paisNascimento', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.paisNascimento ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.EstadoCivil}
          >
            <option value="">Seleccione o país</option>
            {paises.map((pais) => (
              <option key={pais} value={pais}>
                {pais}
              </option>
            ))}
          </select>
          {errors.pessoais.paisNascimento && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.paisNascimento}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Data de Nascimento *
          </label>
          <input
            type="date"
            value={formData.pessoais.dataNascimento}
            onChange={(e) => handleInputChange('pessoais', 'dataNascimento', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.dataNascimento ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.paisNascimento}
          />
          {errors.pessoais.dataNascimento && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.dataNascimento}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Província de Nascimento *
          </label>
          <select
            value={formData.pessoais.provinciaNascimento}
            onChange={(e) => handleInputChange('pessoais', 'provinciaNascimento', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.provinciaNascimento ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={formData.pessoais.paisNascimento !== 'Moçambique' || !formData.pessoais.dataNascimento}
          >
            <option value="">Seleccione a província</option>
            {Object.keys(provinciasDistritos).map((provincia) => (
              <option key={provincia} value={provincia}>
                {provincia}
              </option>
            ))}
          </select>
          {errors.pessoais.provinciaNascimento && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.provinciaNascimento}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Distrito de Nascimento *
          </label>
          <select
            value={formData.pessoais.distritoNascimento}
            onChange={(e) => handleInputChange('pessoais', 'distritoNascimento', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.distritoNascimento ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.provinciaNascimento}
          >
            <option value="">Seleccione o distrito</option>
            {formData.pessoais.provinciaNascimento &&
              provinciasDistritos[formData.pessoais.provinciaNascimento as keyof typeof provinciasDistritos]?.map((distrito) => (
                <option key={distrito} value={distrito}>
                  {distrito}
                </option>
              ))}
          </select>
          {errors.pessoais.distritoNascimento && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.distritoNascimento}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Província de Residência *
          </label>
          <select
            value={formData.pessoais.provinciaResidencia}
            onChange={(e) => handleInputChange('pessoais', 'provinciaResidencia', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.provinciaResidencia ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.distritoNascimento}
          >
            <option value="">Seleccione a província</option>
            {Object.keys(provinciasDistritos).map((provincia) => (
              <option key={provincia} value={provincia}>
                {provincia}
              </option>
            ))}
          </select>
          {errors.pessoais.provinciaResidencia && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.provinciaResidencia}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Local de Realização dos Exames *
          </label>
          <select
            value={formData.pessoais.localdeRealizacaodoExame}
            onChange={(e) => handleInputChange('pessoais', 'localdeRealizacaodoExame', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.pessoais.localdeRealizacaodoExame ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.pessoais.provinciaResidencia}
          >
            <option value="">Selecione o Distrito</option>
            {Object.entries(capitaisProvinciais).map(([, capitais]) =>
              capitais.map((capital) => (
                <option key={capital} value={capital}>
                  {capital}
                </option>
              ))
            )}
          </select>
          {errors.pessoais.localdeRealizacaodoExame && (
            <p className="text-red-500 text-xs mt-1">{errors.pessoais.localdeRealizacaodoExame}</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderDocumentos = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tipo de Documento *
          </label>
          <select
            value={formData.documentos.tipoDocumento}
            onChange={(e) => handleInputChange('documentos', 'tipoDocumento', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.tipoDocumento ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Seleccione o tipo</option>
            <option value="bi">Bilhete de Identidade</option>
            <option value="dire">DIRE</option>
            <option value="passaporte">Passaporte</option>
          </select>
          {errors.documentos.tipoDocumento && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.tipoDocumento}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Número do Documento *
          </label>
          <input
            type="text"
            value={formData.documentos.numeroDocumento}
            onChange={(e) => handleInputChange('documentos', 'numeroDocumento', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.numeroDocumento ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Digite o número do documento"
            disabled={!formData.documentos.tipoDocumento}
          />
          {errors.documentos.numeroDocumento && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.numeroDocumento}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Data de Validação *
          </label>
          <input
            type="date"
            value={formData.documentos.dataValidacao}
            onChange={(e) => handleInputChange('documentos', 'dataValidacao', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.dataValidacao ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.documentos.numeroDocumento}
          />
          {errors.documentos.dataValidacao && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.dataValidacao}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Upload do NUIT *
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition-colors">
            <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
            <p className="text-xs text-gray-600 mb-2">
              Clique para seleccionar o arquivo do NUIT
            </p>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileUpload(e.target.files, true)}
              className="hidden"
              id="nuit-upload"
              disabled={!formData.documentos.dataValidacao}
            />
            <label
              htmlFor="nuit-upload"
              className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
            >
              Seleccionar NUIT
            </label>
            {formData.documentos.arquivos.length > 0 && (
              <p className="text-xs text-green-600 mt-2">
                Arquivo: {formData.documentos.arquivos[0]?.name}
              </p>
            )}
            {errors.documentos.arquivos && (
              <p className="text-red-500 text-xs mt-1">{errors.documentos.arquivos}</p>
            )}
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Telemóvel *
          </label>
          <input
            type="tel"
            value={formData.documentos.telemovel}
            onChange={(e) => handleInputChange('documentos', 'telemovel', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.telemovel ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="+258 XX XXX XXXX"
            disabled={formData.documentos.arquivos.length === 0}
          />
          {errors.documentos.telemovel && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.telemovel}</p>
          )}
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">Informações Académicas</h4>
        <p className="text-sm text-blue-700">
          Selecione sua formação para ver os cursos disponíveis na próxima aba.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Formação Necessária *
          </label>
          <div className={`relative ${loadingFormacoes ? 'opacity-50' : ''}`}>
            <select
              value={formData.documentos.formacaoNecessaria}
              onChange={(e) => handleInputChange('documentos', 'formacaoNecessaria', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
                errors.documentos.formacaoNecessaria ? 'border-red-500' : 'border-gray-300'
              } ${loadingFormacoes ? 'cursor-not-allowed' : ''}`}
              disabled={!formData.documentos.telemovel || loadingFormacoes}
            >
              <option value="">Seleccione o nível</option>
              {loadingFormacoes ? (
                <option value="" disabled>Carregando formações...</option>
              ) : (
                formacoesNecessarias.map((formacao, index) => (
                  <option key={index} value={formacao}>
                    {formacao.length > 60 ? `${formacao.substring(0, 60)}...` : formacao}
                  </option>
                ))
              )}
            </select>
            {loadingFormacoes && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              </div>
            )}
          </div>
          {errors.documentos.formacaoNecessaria && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.formacaoNecessaria}</p>
          )}
        
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ano de Conclusão *
          </label>
          <input
            type="number"
            min="1990"
            max={new Date().getFullYear()}
            value={formData.documentos.anoConclusao}
            onChange={(e) => handleInputChange('documentos', 'anoConclusao', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.anoConclusao ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ex: 2023"
            disabled={!formData.documentos.formacaoNecessaria}
          />
          {errors.documentos.anoConclusao && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.anoConclusao}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Província da Escola *
          </label>
          <select
            value={formData.documentos.provinciaEscola}
            onChange={(e) => handleInputChange('documentos', 'provinciaEscola', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.provinciaEscola ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={!formData.documentos.anoConclusao}
          >
            <option value="">Seleccione a província</option>
            {Object.keys(provinciasDistritos).map((provincia) => (
              <option key={provincia} value={provincia}>
                {provincia}
              </option>
            ))}
          </select>
          {errors.documentos.provinciaEscola && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.provinciaEscola}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Escola Pré-Universitária *
          </label>
          <input
            type="text"
            value={formData.documentos.escolaPreUniversitaria}
            onChange={(e) => handleInputChange('documentos', 'escolaPreUniversitaria', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
              errors.documentos.escolaPreUniversitaria ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Nome da escola onde concluiu"
            disabled={!formData.documentos.provinciaEscola}
          />
          {errors.documentos.escolaPreUniversitaria && (
            <p className="text-red-500 text-xs mt-1">{errors.documentos.escolaPreUniversitaria}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Upload de Documentos
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-2" />
          <p className="text-sm text-gray-600 mb-2">
            Arraste arquivos aqui ou clique para seleccionar
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Formatos aceites: PDF, JPG, PNG (máx. 3MB por arquivo)
          </p>
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => handleFileUpload(e.target.files)}
            className="hidden"
            id="file-upload"
            disabled={!formData.documentos.escolaPreUniversitaria}
          />
          <label
            htmlFor="file-upload"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
          >
            Seleccionar Arquivos
          </label>
        </div>

        {formData.documentos.arquivos.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-sm font-semibold text-gray-700">Arquivos selecionados:</p>
            {formData.documentos.arquivos.map((file, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                <span className="text-sm text-gray-700">{file.name}</span>
                <button
                  onClick={() => {
                    const updatedArquivos = formData.documentos.arquivos.filter((_, i) => i !== index);
                    setFormData(prev => ({
                      ...prev,
                      documentos: { ...prev.documentos, arquivos: updatedArquivos }
                    }));
                    setErrors(prev => ({
                      ...prev,
                      documentos: {
                        ...prev.documentos,
                        arquivos: updatedArquivos.length > 0 ? '' : 'O arquivo NUIT é obrigatório.'
                      }
                    }));
                  }}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

 const renderCursos = () => (
  <div className="space-y-6">
    <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
      <div className="flex items-center mb-2">
        <GraduationCap className="h-5 w-5 text-blue-600 mr-2" />
        <h4 className="font-semibold text-blue-800">Cursos Disponíveis</h4>
      </div>
      {formData.documentos.formacaoNecessaria && (
        <p className="text-sm text-blue-700 mb-2">
          Baseado na formação: <strong>{formData.documentos.formacaoNecessaria.substring(0, 50)}{formData.documentos.formacaoNecessaria.length > 50 ? '...' : ''}</strong>
        </p>
      )}
      <p className="text-sm text-blue-700">
        <strong>Importante:</strong> Pode seleccionar até 2 cursos por ordem de preferência.
      </p>
    </div>

    {loadingCursos ? (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-2"></div>
        <span className="text-gray-600">Carregando cursos compatíveis...</span>
      </div>
    ) : cursosDisponiveis.length === 0 ? (
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <GraduationCap className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum curso disponível</h3>
        <p className="text-gray-500 mb-4">
          {formData.documentos.formacaoNecessaria 
            ? 'Para esta formação não há cursos disponíveis no momento.' 
            : 'Selecione uma formação na aba Documentos para ver os cursos disponíveis.'
          }
        </p>
        {formData.documentos.formacaoNecessaria && (
          <button
            onClick={() => {
              setFormData(prev => ({
                ...prev,
                documentos: { ...prev.documentos, formacaoNecessaria: '' }
              }));
              setActiveTab(1);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Alterar Formação
          </button>
        )}
      </div>
    ) : (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              1º Curso (Preferência) *
            </label>
            <select
              value={formData.cursos.primeiroCurso}
              onChange={(e) => handleInputChange('cursos', 'primeiroCurso', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all ${
                errors.cursos.primeiroCurso ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Seleccione o curso</option>
              {cursosDisponiveis.map((curso) => (
                <option key={curso.id} value={curso.id}>
                  {curso.nome}
                </option>
              ))}
            </select>
            {errors.cursos.primeiroCurso && (
              <p className="text-red-500 text-xs mt-1">{errors.cursos.primeiroCurso}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              2º Curso (Opcional)
            </label>
            <select
              value={formData.cursos.segundoCurso}
              onChange={(e) => handleInputChange('cursos', 'segundoCurso', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
              disabled={!formData.cursos.primeiroCurso}
            >
              <option value="">Seleccione o curso (opcional)</option>
              {cursosDisponiveis
                .filter(curso => curso.id !== Number(formData.cursos.primeiroCurso))
                .map((curso) => (
                  <option key={curso.id} value={curso.id}>
                    {curso.nome}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* SEÇÃO DE SENHA COM CONFIRMAÇÃO */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold text-yellow-800 mb-3 flex items-center">
            <Lock className="h-5 w-5 mr-2" />
            Defina sua Senha de Acesso *
          </h4>
          <div className="space-y-3">
            <div className="relative">
              <label className="block text-sm font-medium text-yellow-700 mb-1">
                Senha *
              </label>
              <input
                type="password"
                value={formData.cursos.senha}
                onChange={(e) => handleInputChange('cursos', 'senha', e.target.value)}
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent outline-none transition-all ${
                  errors.cursos.senha ? 'border-red-500' : 'border-yellow-300'
                }`}
                placeholder="Digite uma senha segura (mínimo 6 caracteres)"
                disabled={!formData.cursos.primeiroCurso}
              />
              {errors.cursos.senha && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.cursos.senha}
                </p>
              )}
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-yellow-700 mb-1">
                Confirmar Senha *
              </label>
              <input
                type="password"
                value={formData.cursos.confirmarSenha}
                onChange={(e) => handleInputChange('cursos', 'confirmarSenha', e.target.value)}
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-yellow-600 focus:border-transparent outline-none transition-all ${
                  errors.cursos.confirmarSenha ? 'border-red-500' : 'border-yellow-300'
                }`}
                placeholder="Digite a senha novamente"
                disabled={!formData.cursos.senha}
              />
              {errors.cursos.confirmarSenha && (
                <p className="text-red-500 text-xs mt-1 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {errors.cursos.confirmarSenha}
                </p>
              )}
            </div>
          </div>
          
          {/* Indicador de força da senha */}
          {formData.cursos.senha && (
            <div className="mt-3">
              <div className="flex items-center space-x-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${
                  formData.cursos.senha.length >= 6 && formData.cursos.senha.length <= 8 
                    ? 'bg-yellow-500' 
                    : formData.cursos.senha.length > 8 
                    ? 'bg-green-500' 
                    : 'bg-gray-300'
                }`}></div>
                <div className={`w-2 h-2 rounded-full ${
                  formData.cursos.senha.length >= 6 && formData.cursos.senha.length <= 8 
                    ? 'bg-yellow-500' 
                    : formData.cursos.senha.length > 8 
                    ? 'bg-green-500' 
                    : 'bg-gray-300'
                }`}></div>
                <div className={`w-2 h-2 rounded-full ${
                  formData.cursos.senha.length >= 6 && formData.cursos.senha.length <= 8 
                    ? 'bg-yellow-500' 
                    : formData.cursos.senha.length > 8 
                    ? 'bg-green-500' 
                    : 'bg-gray-300'
                }`}></div>
              </div>
              <p className={`text-xs ${
                formData.cursos.senha.length >= 6 && formData.cursos.senha.length <= 8 
                  ? 'text-yellow-700' 
                  : formData.cursos.senha.length > 8 
                  ? 'text-green-700' 
                  : 'text-gray-500'
              }`}>
                {formData.cursos.senha.length < 6 
                  ? 'Senha muito fraca' 
                  : formData.cursos.senha.length <= 8 
                  ? 'Senha média' 
                  : 'Senha forte'
                }
              </p>
            </div>
          )}

          <p className="text-xs text-yellow-700 mt-2">
            Esta senha será usada para futuras consultas ao sistema. Escolha uma senha segura com pelo menos 6 caracteres.
          </p>
          
          {/* Botão para limpar senhas */}
          {(formData.cursos.senha || formData.cursos.confirmarSenha) && (
            <button
              type="button"
              onClick={() => {
                setFormData(prev => ({
                  ...prev,
                  cursos: {
                    ...prev.cursos,
                    senha: '',
                    confirmarSenha: ''
                  }
                }));
                setErrors(prev => ({
                  ...prev,
                  cursos: {
                    ...prev.cursos,
                    senha: '',
                    confirmarSenha: ''
                  }
                }));
              }}
              className="text-xs text-yellow-600 hover:text-yellow-800 mt-2 underline flex items-center"
            >
              <X className="h-3 w-3 mr-1" />
              Limpar senhas
            </button>
          )}
        </div>

        {/* Resumo dos cursos selecionados */}
        {formData.cursos.primeiroCurso && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Cursos Selecionados:</h4>
            <ul className="text-sm text-green-700 space-y-4">
              <li>
                <strong>1º:</strong> {cursosDisponiveis.find(c => c.id === Number(formData.cursos.primeiroCurso))?.nome}
                {cursosDisponiveis.find(c => c.id === Number(formData.cursos.primeiroCurso))?.disciplinas.length > 0 && (
                  <div className="ml-4 mt-1">
                    <strong>Disciplinas:</strong>
                    <ul className="list-disc list-inside text-sm text-gray-700">
                      {cursosDisponiveis.find(c => c.id === Number(formData.cursos.primeiroCurso))?.disciplinas.map((disciplina) => (
                        <li key={disciplina.id}>{disciplina.nome}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
              {formData.cursos.segundoCurso && (
                <li>
                  <strong>2º:</strong> {cursosDisponiveis.find(c => c.id === Number(formData.cursos.segundoCurso))?.nome}
                  {cursosDisponiveis.find(c => c.id === Number(formData.cursos.segundoCurso))?.disciplinas.length > 0 && (
                    <div className="ml-4 mt-1">
                      <strong>Disciplinas:</strong>
                      <ul className="list-disc list-inside text-sm text-gray-700">
                        {cursosDisponiveis.find(c => c.id === Number(formData.cursos.segundoCurso))?.disciplinas.map((disciplina) => (
                          <li key={disciplina.id}>{disciplina.nome}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              )}
            </ul>
          </div>
        )}
      </>
    )}
  </div>
);
  const renderInscriptionInfo = () => {
    if (!isSubmitted || !numeroInscricao || !password) return null;

    return (
      <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-green-800">
              Pré-inscrição submetida com sucesso!
            </h3>
            <div className="mt-2 text-sm text-green-700">
              <p><strong>Número do candidato:</strong> {numeroInscricao}</p>
              <p><strong>Password:</strong> ******</p>
              <p className="text-xs mt-1">Guarde este número e password para futuras consultas.</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return renderDadosPessoais();
      case 1:
        return renderDocumentos();
      case 2:
        return (
          <div>
            {renderCursos()}
            {renderInscriptionInfo()}
          </div>
        );
      default:
        return renderDadosPessoais();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="border-b border-gray-200">
            <nav
              className="flex items-center px-0 sm:px-6 relative"
              aria-label="Tabs"
              style={{ overflow: 'hidden', width: '100%' }}
            >
              <a
                href="#"
                onClick={e => { e.preventDefault(); handleBackToLogin(); }}
                className="py-2 px-3 sm:px-5 border-b-2 border-transparent bg-gray-100 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-200 transition-all flex items-center mr-2"
                style={{ height: '40px' }}
                aria-label="Voltar"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden md:inline ml-1">Voltar</span>
              </a>
              <div className="flex-1 flex justify-center">
                <div
                  className={`
                    flex items-center
                    transition-transform duration-300
                    md:transform-none
                  `}
                  style={{
                    transform:
                      window.innerWidth < 768
                        ? `translateX(-${activeTab * 120}px)`
                        : 'none',
                  }}
                >
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          if (tab.id > activeTab && !validateTab(activeTab)) {
                            alert('Por favor, corrija os erros na aba atual antes de avançar.');
                            return;
                          }
                          setActiveTab(tab.id);
                        }}
                        className={`${
                          activeTab === tab.id
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-all`}
                        style={{ minWidth: 120 }}
                      >
                        <Icon className="h-5 w-5" />
                        {tab.name}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setShowHelp(true)}
                    className="flex items-center justify-center bg-blue-50 text-blue-700 rounded-lg font-medium text-sm hover:bg-blue-100 transition-colors ml-2 w-8 min-w-8 max-w-8 h-8 md:hidden"
                    aria-label="Ajuda"
                  >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                      <path stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 17h.01M12 13a2 2 0 1 0-2-2m2 2v2m0-10a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z"/>
                    </svg>
                  </button>
                </div>
              </div>
              <a
                href="#"
                onClick={e => { e.preventDefault(); setShowHelp(true); }}
                className="ml-auto py-2 px-3 sm:px-5 border-b-2 border-transparent bg-blue-50 text-blue-700 rounded-lg font-medium text-sm hover:bg-blue-100 hover:border-blue-300 transition-all flex items-center hidden md:flex"
                style={{ marginLeft: 'auto', height: '40px' }}
              >
                Ajuda?
              </a>
            </nav>
          </div>

          <div className="px-6 py-8">
            {renderContent()}
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row gap-3 sm:justify-between">
              <div className="flex gap-3">
                {activeTab > 0 && !isSubmitted && (
                  <button
                    onClick={handlePrevious}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Anterior
                  </button>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {isSubmitted ? 'Editar' : 'Cancelar'}
                </button>
                {!isSubmitted && activeTab < 2 && (
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Seguinte
                  </button>
                )}
                {!isSubmitted && activeTab === 2 && (
                  <button
                    onClick={handleSubmit}
                    className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Submeter Pré-Inscrição
                  </button>
                )}
                {isSubmitted && (
                  <button
                    onClick={handlePrint}
                    className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Imprimir
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {showHelp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative">
              <button
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
                onClick={() => { setShowHelp(false); setHelpFeedback(null); }}
                aria-label="Fechar"
              >
                <X className="h-6 w-6" />
              </button>
              <h2 className="text-xl font-bold mb-4 text-blue-700">Ajuda - Passos para Pré-Inscrição</h2>
              <ol className="list-decimal list-inside text-gray-800 space-y-1 mb-4 text-sm">
                <li>Acesse o sistema através do link oficial disponibilizado pela instituição.</li>
                <li>Na aba <b>Dados Pessoais</b>, preencha todos os campos obrigatórios, incluindo nome, apelido, data de nascimento, entre outros.</li>
                <li>Na aba <b>Documentos</b>, faça o upload do NUIT (obrigatório) e, opcionalmente, de um documento de identificação válido (BI, Passaporte, etc.).</li>
                <li>Selecione sua <b>formação necessária</b> - isso determinará quais cursos estarão disponíveis.</li>
                <li>Na aba <b>Cursos</b>, selecione até dois cursos compatíveis com sua formação acadêmica.</li>
                <li>Defina uma palavra-passe segura para acesso futuro ao sistema.</li>
                <li>O sistema gerará uma referência bancária para pagamento da taxa de 900 meticais.</li>
                <li>Realize o pagamento utilizando os dados bancários fornecidos.</li>
                <li>Após validação do pagamento, o sistema bloqueará edições, mas permitirá consultar e imprimir o comprovativo em PDF.</li>
                <li>Antes do pagamento, o candidato pode cancelar a inscrição a qualquer momento.</li>
                <li>Para suporte, contate os canais oficiais indicados no sistema (e-mail ou telefone).</li>
              </ol>
              <div className="mb-4">
                <h3 className="font-semibold text-blue-700 mb-1">Notas Importantes</h3>
                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                  <li>Verifique a validade do NUIT antes de iniciar o processo.</li>
                  <li>A formação selecionada determina os cursos disponíveis - escolha com atenção.</li>
                  <li>Arquivos para upload devem estar nos formatos pdf, jpg ou png e não exceder 3 MB.</li>
                  <li>A taxa de inscrição não é reembolsável após a validação do pagamento.</li>
                </ul>
              </div>
              {helpFeedback === null && (
                <div className="flex items-center gap-3 mt-4">
                  <span className="text-sm text-gray-700">Esta informação foi útil?</span>
                  <button
                    className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 font-medium text-sm"
                    onClick={() => setHelpFeedback(true)}
                  >
                    Sim
                  </button>
                  <button
                    className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 font-medium text-sm"
                    onClick={() => setHelpFeedback(false)}
                  >
                    Não
                  </button>
                </div>
              )}
              {helpFeedback === true && (
                <div className="mt-4 text-green-700 text-sm font-medium">
                  Obrigado pelo seu feedback!
                </div>
              )}
              {helpFeedback === false && (
                <div className="mt-4 text-red-700 text-sm font-medium">
                  Para mais suporte, contacte a universidade pelo telefone <b>(+258) 21 123 456</b>.
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default PreRegistrationForm;