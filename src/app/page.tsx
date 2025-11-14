'use client';

import { useState, useEffect } from 'react';
import { 
  Brain, 
  Calendar, 
  Crown, 
  MessageCircle, 
  Plus, 
  Clock, 
  Check, 
  X,
  Send,
  Lock,
  BookOpen,
  Heart,
  Shield,
  Zap,
  Star,
  Users,
  Timer,
  ArrowRight,
  Quote,
  User,
  LogOut,
  Activity,
  Smile,
  Zap as ZapIcon,
  Target,
  Puzzle,
  Waves,
  Palette,
  Music,
  Menu,
  Edit3,
  Home,
  UserPlus,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Reply,
  Camera,
  Mail,
  Phone,
  AlertTriangle,
  Bell,
  BellOff
} from 'lucide-react';
import { mentalDisorders, games, storage, generateAIResponse, quizQuestions, generateHumanitarianAnalysis } from '@/lib/utils';
import { UserData, Medication, ChatMessage, QuizAnswer, CommunityPost, CustomDisorder } from '@/lib/types';
import AuthModal from '@/components/AuthModal';
import DisorderModal from '@/components/DisorderModal';

export default function LidarBemApp() {
  const [activeTab, setActiveTab] = useState('quiz');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    plan: { type: 'free' },
    medications: [],
    chatHistory: [],
    completedGames: [],
    quizCompleted: false,
    recommendedPlan: 'free',
    isLoggedIn: false,
    communityPosts: [],
    customDisorders: []
  });
  const [selectedDisorder, setSelectedDisorder] = useState(mentalDisorders[0]);
  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: '',
    time: '',
    notes: '',
    notificationEnabled: false
  });
  const [editingMedication, setEditingMedication] = useState<string | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [showAddMed, setShowAddMed] = useState(false);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showDisorderModal, setShowDisorderModal] = useState(false);
  const [selectedDisorderForModal, setSelectedDisorderForModal] = useState(null);
  const [medicationDetails, setMedicationDetails] = useState({
    name: '',
    time: '',
    dosage: '',
    customDosage: ''
  });
  const [showMedicationInput, setShowMedicationInput] = useState(false);
  
  // Estados para comunidade
  const [newPost, setNewPost] = useState('');
  const [showAddPost, setShowAddPost] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentingPost, setCommentingPost] = useState<string | null>(null);
  
  // Estados para adicionar transtorno customizado
  const [showAddDisorder, setShowAddDisorder] = useState(false);
  const [newDisorder, setNewDisorder] = useState({
    name: '',
    description: '',
    isForSelf: true,
    relationName: '',
    symptoms: '',
    personalTips: ''
  });

  // Estados para confirmação de email e foto de perfil
  const [showEmailConfirmation, setShowEmailConfirmation] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');
  const [showProfilePhoto, setShowProfilePhoto] = useState(false);
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');

  // Carregar dados do localStorage
  useEffect(() => {
    const data = storage.getUserData();
    setUserData(data);
    if (data.quizCompleted) {
      setActiveTab('learn');
    }
  }, []);

  // Salvar dados no localStorage
  const saveData = (newData: UserData) => {
    setUserData(newData);
    storage.saveUserData(newData);
  };

  // Verificar se tem plano Pro
  const hasPro = userData.plan.type === 'pro' && 
    (!userData.plan.expiresAt || userData.plan.expiresAt > new Date());

  // Ativar plano Pro
  const activatePro = () => {
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + 1);
    
    const newData = {
      ...userData,
      plan: { type: 'pro' as const, expiresAt }
    };
    
    // Se tem detalhes de medicação do quiz e ativa o Pro, migra automaticamente
    if (userData.medicationDetails) {
      const medication: Medication = {
        id: Date.now().toString(),
        name: userData.medicationDetails.name || 'Medicação do Quiz',
        dosage: userData.medicationDetails.dosage || 'Conforme prescrição',
        frequency: 'Conforme orientação médica',
        time: userData.medicationDetails.time || '08:00',
        notes: `${userData.medicationDetails.name} - ${userData.medicationDetails.dosage}`,
        completed: false,
        notificationEnabled: false
      };
      newData.medications = [medication];
    }
    
    saveData(newData);
  };

  // Login/Cadastro
  const handleLogin = (email: string, name: string, phone?: string) => {
    const newData = {
      ...userData,
      isLoggedIn: true,
      userEmail: email,
      userName: name,
      userPhone: phone,
      emailConfirmed: false
    };
    saveData(newData);
    
    // Simular envio de email de confirmação
    setShowEmailConfirmation(true);
  };

  const handleLogout = () => {
    const newData = {
      ...userData,
      isLoggedIn: false,
      userEmail: undefined,
      userName: undefined,
      userPhone: undefined,
      emailConfirmed: false,
      profilePhoto: undefined
    };
    saveData(newData);
  };

  // Confirmar email
  const confirmEmail = () => {
    if (confirmationCode === '123456') { // Código simulado
      const newData = {
        ...userData,
        emailConfirmed: true
      };
      saveData(newData);
      setShowEmailConfirmation(false);
      setShowProfilePhoto(true);
    }
  };

  // Adicionar foto de perfil
  const addProfilePhoto = () => {
    if (profilePhotoUrl) {
      const newData = {
        ...userData,
        profilePhoto: profilePhotoUrl
      };
      saveData(newData);
      setShowProfilePhoto(false);
    }
  };

  // Quiz functions
  const handleQuizAnswer = (answerIndex: number) => {
    const currentQuestion = quizQuestions[currentQuizQuestion];
    
    // Se é a pergunta sobre medicamentos (pergunta 6) e responde que toma
    if (currentQuestion.id === 6 && answerIndex >= 3) {
      setShowMedicationInput(true);
      return;
    }
    
    const newAnswer: QuizAnswer = {
      questionId: currentQuestion.id,
      answer: answerIndex
    };
    
    const newAnswers = [...quizAnswers, newAnswer];
    setQuizAnswers(newAnswers);

    if (currentQuizQuestion < quizQuestions.length - 1) {
      setCurrentQuizQuestion(currentQuizQuestion + 1);
    } else {
      completeQuiz(newAnswers);
    }
  };

  const handleMedicationDetailsSubmit = () => {
    if (!medicationDetails.name.trim() || !medicationDetails.time) return;
    
    const newAnswer: QuizAnswer = {
      questionId: 6,
      answer: 4 // Indica que toma medicamentos
    };
    
    const newAnswers = [...quizAnswers, newAnswer];
    setQuizAnswers(newAnswers);
    
    const newData = {
      ...userData,
      medicationDetails: {
        name: medicationDetails.name,
        time: medicationDetails.time,
        dosage: medicationDetails.dosage === 'custom' ? medicationDetails.customDosage : medicationDetails.dosage
      }
    };
    setUserData(newData);
    
    setShowMedicationInput(false);
    
    if (currentQuizQuestion < quizQuestions.length - 1) {
      setCurrentQuizQuestion(currentQuizQuestion + 1);
    } else {
      completeQuiz(newAnswers);
    }
  };

  const completeQuiz = (answers: QuizAnswer[]) => {
    // Calcular recomendação baseada nas respostas
    const score = answers.reduce((total, answer) => total + answer.answer, 0);
    const recommendedPlan = score >= 30 ? 'pro' : 'free'; // Ajustado para 15 perguntas
    
    const newData = {
      ...userData,
      quizCompleted: true,
      recommendedPlan,
      quizAnswers: answers
    };
    saveData(newData);
    setShowQuizResult(true);
  };

  const startApp = () => {
    setShowQuizResult(false);
    setActiveTab('learn');
  };

  // Adicionar medicação
  const addMedication = () => {
    if (!newMedication.name || !newMedication.time) return;

    const medication: Medication = {
      id: Date.now().toString(),
      name: newMedication.name,
      dosage: newMedication.dosage,
      frequency: newMedication.frequency,
      time: newMedication.time,
      notes: newMedication.notes,
      completed: false,
      notificationEnabled: newMedication.notificationEnabled
    };

    const newData = {
      ...userData,
      medications: [...(userData.medications || []), medication]
    };
    saveData(newData);
    
    setNewMedication({ name: '', dosage: '', frequency: '', time: '', notes: '', notificationEnabled: false });
    setShowAddMed(false);
  };

  // Editar medicação
  const editMedication = (id: string) => {
    const med = userData.medications?.find(m => m.id === id);
    if (med) {
      setNewMedication({
        name: med.name,
        dosage: med.dosage,
        frequency: med.frequency,
        time: med.time,
        notes: med.notes,
        notificationEnabled: med.notificationEnabled || false
      });
      setEditingMedication(id);
      setShowAddMed(true);
    }
  };

  const updateMedication = () => {
    if (!editingMedication || !newMedication.name || !newMedication.time) return;

    const newData = {
      ...userData,
      medications: (userData.medications || []).map(med =>
        med.id === editingMedication
          ? { ...med, ...newMedication }
          : med
      )
    };
    saveData(newData);
    
    setNewMedication({ name: '', dosage: '', frequency: '', time: '', notes: '', notificationEnabled: false });
    setEditingMedication(null);
    setShowAddMed(false);
  };

  // Marcar medicação como tomada
  const toggleMedication = (id: string) => {
    const newData = {
      ...userData,
      medications: (userData.medications || []).map(med =>
        med.id === id ? { ...med, completed: !med.completed } : med
      )
    };
    saveData(newData);
  };

  // Toggle notificação de medicação
  const toggleMedicationNotification = (id: string) => {
    const newData = {
      ...userData,
      medications: (userData.medications || []).map(med =>
        med.id === id ? { ...med, notificationEnabled: !med.notificationEnabled } : med
      )
    };
    saveData(newData);
  };

  // Remover medicação
  const removeMedication = (id: string) => {
    const newData = {
      ...userData,
      medications: (userData.medications || []).filter(med => med.id !== id)
    };
    saveData(newData);
  };

  // Enviar mensagem para IA
  const sendMessage = () => {
    if (!chatMessage.trim()) return;

    const userName = userData.userName || 'você';
    const response = generateAIResponse(chatMessage, userName);
    const newChat: ChatMessage = {
      id: Date.now().toString(),
      message: chatMessage,
      response,
      timestamp: new Date()
    };

    const newData = {
      ...userData,
      chatHistory: [newChat, ...(userData.chatHistory || [])]
    };
    saveData(newData);
    setChatMessage('');
  };

  // Abrir modal do transtorno
  const openDisorderModal = (disorder: any) => {
    setSelectedDisorderForModal(disorder);
    setShowDisorderModal(true);
  };

  // Funções da comunidade
  const addCommunityPost = () => {
    if (!newPost.trim() || !userData.isLoggedIn) return;

    const post: CommunityPost = {
      id: Date.now().toString(),
      content: newPost,
      author: userData.userName || 'Usuário',
      authorPhoto: userData.profilePhoto,
      timestamp: new Date(),
      likes: 0,
      comments: []
    };

    const newData = {
      ...userData,
      communityPosts: [post, ...(userData.communityPosts || [])]
    };
    saveData(newData);
    setNewPost('');
    setShowAddPost(false);
  };

  const addComment = (postId: string) => {
    if (!newComment.trim() || !userData.isLoggedIn) return;

    const comment = {
      id: Date.now().toString(),
      content: newComment,
      author: userData.userName || 'Usuário',
      timestamp: new Date()
    };

    const newData = {
      ...userData,
      communityPosts: (userData.communityPosts || []).map(post =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    };
    saveData(newData);
    setNewComment('');
    setCommentingPost(null);
  };

  const likePost = (postId: string) => {
    const newData = {
      ...userData,
      communityPosts: (userData.communityPosts || []).map(post =>
        post.id === postId
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    };
    saveData(newData);
  };

  // Adicionar transtorno customizado com análise humanitária da IA
  const addCustomDisorder = () => {
    if (!newDisorder.name.trim()) return;

    // Usar a nova função de análise humanitária
    const humanitarianAnalysis = generateHumanitarianAnalysis(
      newDisorder.name,
      newDisorder.description,
      newDisorder.symptoms,
      newDisorder.isForSelf
    );

    const disorder: CustomDisorder = {
      id: Date.now().toString(),
      name: newDisorder.name,
      description: newDisorder.description || humanitarianAnalysis.disorderInfo,
      isForSelf: newDisorder.isForSelf,
      relationName: newDisorder.relationName,
      symptoms: newDisorder.symptoms ? newDisorder.symptoms.split(',').map(s => s.trim()).filter(s => s) : [],
      personalTips: humanitarianAnalysis.selfCareTips,
      supportGuidance: humanitarianAnalysis.supportGuidance,
      disorderInfo: humanitarianAnalysis.disorderInfo,
      resources: humanitarianAnalysis.resources,
      createdAt: new Date(),
      aiGenerated: true // Sempre usa análise da IA
    };

    const newData = {
      ...userData,
      customDisorders: [...(userData.customDisorders || []), disorder]
    };
    saveData(newData);
    
    setNewDisorder({
      name: '',
      description: '',
      isForSelf: true,
      relationName: '',
      symptoms: '',
      personalTips: ''
    });
    setShowAddDisorder(false);
  };

  // SVGs dos transtornos
  const getDisorderIcon = (disorderId: string) => {
    const iconProps = { className: "h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-white" };
    
    switch (disorderId) {
      case 'tdah':
        return <ZapIcon {...iconProps} />;
      case 'tea':
        return <Puzzle {...iconProps} />;
      case 'ansiedade':
        return <Activity {...iconProps} />;
      case 'depressao':
        return <Heart {...iconProps} />;
      case 'bipolaridade':
        return <Waves {...iconProps} />;
      case 'esquizofrenia':
        return <Target {...iconProps} />;
      case 'personalidade':
        return <Palette {...iconProps} />;
      case 'alimentares':
        return <Smile {...iconProps} />;
      default:
        return <Brain {...iconProps} />;
    }
  };

  const getDisorderColor = (disorderId: string) => {
    const colors = {
      'tdah': 'from-yellow-400 to-orange-500',
      'tea': 'from-blue-400 to-indigo-500',
      'ansiedade': 'from-red-400 to-pink-500',
      'depressao': 'from-purple-400 to-indigo-500',
      'bipolaridade': 'from-green-400 to-teal-500',
      'esquizofrenia': 'from-gray-400 to-slate-500',
      'personalidade': 'from-pink-400 to-rose-500',
      'alimentares': 'from-emerald-400 to-green-500'
    };
    return colors[disorderId as keyof typeof colors] || 'from-blue-400 to-purple-500';
  };

  // Quiz inicial com pergunta sobre medicamentos
  if (!userData.quizCompleted && !showQuizResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 w-full overflow-x-hidden">
        {/* Header do Quiz */}
        <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-100 w-full">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center items-center h-16">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-xl">
                  <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <div className="text-center">
                  <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    LidarBem
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-600">Acolhe, organiza e ajuda</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Quiz Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Vamos conhecer suas necessidades
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6 px-4">
              Responda algumas perguntas para que possamos recomendar o melhor plano para você
            </p>
            <div className="flex justify-center mb-8">
              <div className="bg-white rounded-full px-4 sm:px-6 py-2 shadow-sm border">
                <span className="text-sm font-medium text-gray-600">
                  Pergunta {currentQuizQuestion + 1} de {quizQuestions.length}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 max-w-2xl mx-auto w-full">
            <div className="mb-6">
              <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuizQuestion + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
              
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6">
                {quizQuestions[currentQuizQuestion].question}
              </h3>
              
              {!showMedicationInput ? (
                <div className="space-y-3">
                  {quizQuestions[currentQuizQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuizAnswer(index)}
                      className="w-full text-left p-3 sm:p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm sm:text-base text-gray-700 group-hover:text-blue-700 pr-2">
                          {option}
                        </span>
                        <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-gray-600 mb-4 text-sm sm:text-base">
                    Por favor, nos conte mais detalhes sobre seus medicamentos:
                  </p>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome do medicamento
                    </label>
                    <input
                      type="text"
                      value={medicationDetails.name}
                      onChange={(e) => setMedicationDetails({...medicationDetails, name: e.target.value})}
                      placeholder="Ex: Fluoxetina"
                      className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Horário
                    </label>
                    <input
                      type="time"
                      value={medicationDetails.time}
                      onChange={(e) => setMedicationDetails({...medicationDetails, time: e.target.value})}
                      className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dosagem (mg)
                    </label>
                    <select
                      value={medicationDetails.dosage}
                      onChange={(e) => setMedicationDetails({...medicationDetails, dosage: e.target.value})}
                      className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-sm sm:text-base"
                    >
                      <option value="">Selecione a dosagem</option>
                      <option value="5mg">5mg</option>
                      <option value="10mg">10mg</option>
                      <option value="20mg">20mg</option>
                      <option value="50mg">50mg</option>
                      <option value="100mg">100mg</option>
                      <option value="custom">Personalizado</option>
                    </select>
                  </div>

                  {medicationDetails.dosage === 'custom' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dosagem personalizada
                      </label>
                      <input
                        type="text"
                        value={medicationDetails.customDosage}
                        onChange={(e) => setMedicationDetails({...medicationDetails, customDosage: e.target.value})}
                        placeholder="Ex: 15mg, 0.5mg, etc."
                        className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all text-sm sm:text-base"
                      />
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-6">
                    <button
                      onClick={() => setShowMedicationInput(false)}
                      className="w-full sm:flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all text-sm sm:text-base"
                    >
                      Voltar
                    </button>
                    <button
                      onClick={handleMedicationDetailsSubmit}
                      className="w-full sm:flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all text-sm sm:text-base"
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Resultado do Quiz
  if (showQuizResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4 w-full overflow-x-hidden">
        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-2xl w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-8 w-8 text-white" />
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Avaliação Concluída!
            </h2>
            
            <p className="text-base sm:text-lg text-gray-600 mb-8">
              Com base nas suas respostas, recomendamos o plano{' '}
              <span className="font-semibold text-blue-600">
                {userData.recommendedPlan === 'pro' ? 'Pro' : 'Gratuito'}
              </span>{' '}
              para você.
            </p>

            {userData.recommendedPlan === 'pro' && (
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 sm:p-6 mb-8">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                  Recomendamos o Plano Pro porque:
                </h3>
                <ul className="text-xs sm:text-sm text-gray-700 space-y-1 text-left">
                  <li>• Você precisa de ferramentas avançadas de organização</li>
                  <li>• O suporte da IA será valioso para suas dúvidas</li>
                  {userData.medicationDetails && (
                    <li>• O cronograma de medicamentos será essencial para você</li>
                  )}
                </ul>
              </div>
            )}
            
            <button
              onClick={startApp}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg"
            >
              Começar a usar o LidarBem
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 w-full overflow-x-hidden">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-100 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Mobile: Menu Button (Left) + Logo/Title (Right) */}
            <div className="flex items-center justify-between w-full sm:w-auto">
              {/* Mobile Menu Button - LEFT */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="sm:hidden p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Menu className="h-6 w-6" />
              </button>

              {/* Logo and Title - RIGHT on mobile, LEFT on desktop */}
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 sm:p-3 rounded-xl shadow-lg">
                  <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    LidarBem
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium">Apoiar pessoas queridas e colegas de trabalho</p>
                </div>
              </div>
            </div>
            
            {/* Desktop User Info */}
            <div className="hidden sm:flex items-center space-x-4">
              {userData.isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  {userData.profilePhoto ? (
                    <img 
                      src={userData.profilePhoto} 
                      alt="Foto de perfil" 
                      className="w-10 h-10 rounded-full object-cover border-2 border-blue-200"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {userData.userName?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900 flex items-center space-x-1">
                      <span>{userData.userName}</span>
                      {userData.emailConfirmed && <Check className="h-4 w-4 text-green-500" />}
                    </p>
                    <p className="text-xs text-gray-500">{userData.userEmail}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg"
                >
                  <User className="h-4 w-4" />
                  <span>Entrar</span>
                </button>
              )}
              
              <div className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-sm ${
                hasPro 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {hasPro ? (
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <Crown className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>Pro Ativo</span>
                  </div>
                ) : (
                  'Plano Gratuito'
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden bg-white border-t border-gray-100 shadow-lg w-full">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile User Info */}
              {userData.isLoggedIn ? (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {userData.profilePhoto ? (
                      <img 
                        src={userData.profilePhoto} 
                        alt="Foto de perfil" 
                        className="w-10 h-10 rounded-full object-cover border-2 border-blue-200"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {userData.userName?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900 flex items-center space-x-1">
                        <span>{userData.userName}</span>
                        {userData.emailConfirmed && <Check className="h-4 w-4 text-green-500" />}
                      </p>
                      <p className="text-xs text-gray-500">{userData.userEmail}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setShowAuthModal(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg"
                >
                  <User className="h-4 w-4" />
                  <span>Entrar</span>
                </button>
              )}

              {/* Mobile Navigation */}
              <div className="space-y-2">
                {[
                  { id: 'learn', label: 'Aprender', icon: BookOpen },
                  { id: 'medications', label: 'Remédios', icon: Calendar, pro: true },
                  { id: 'plans', label: 'Planos', icon: Crown },
                  { id: 'ai', label: 'IA Assistente', icon: MessageCircle, pro: true },
                  { id: 'community', label: 'Comunidade', icon: MessageSquare },
                  { id: 'tips', label: 'Dicas Personalizadas', icon: Target, pro: true }
                ].map(({ id, label, icon: Icon, pro }) => (
                  <button
                    key={id}
                    onClick={() => {
                      setActiveTab(id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 py-3 px-4 rounded-xl font-medium transition-all ${
                      activeTab === id
                        ? 'bg-blue-50 text-blue-600 border border-blue-200'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{label}</span>
                    {pro && !hasPro && <Lock className="h-4 w-4 text-gray-400 ml-auto" />}
                  </button>
                ))}
              </div>

              {/* Mobile Plan Status */}
              <div className={`p-3 rounded-xl text-center text-sm font-medium ${
                hasPro 
                  ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {hasPro ? (
                  <div className="flex items-center justify-center space-x-2">
                    <Crown className="h-4 w-4" />
                    <span>Pro Ativo</span>
                  </div>
                ) : (
                  'Plano Gratuito'
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Desktop Navigation */}
      <nav className="hidden sm:block bg-white/80 backdrop-blur-sm shadow-sm border-b border-gray-100 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 w-full overflow-x-auto">
            {[
              { id: 'learn', label: 'Aprender', icon: BookOpen },
              { id: 'medications', label: 'Remédios', icon: Calendar, pro: true },
              { id: 'plans', label: 'Planos', icon: Crown },
              { id: 'ai', label: 'IA Assistente', icon: MessageCircle, pro: true },
              { id: 'community', label: 'Comunidade', icon: MessageSquare },
              { id: 'tips', label: 'Dicas Personalizadas', icon: Target, pro: true }
            ].map(({ id, label, icon: Icon, pro }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center space-x-2 py-4 px-3 border-b-2 font-medium text-sm whitespace-nowrap transition-all ${
                  activeTab === id
                    ? 'border-blue-500 text-blue-600 bg-blue-50/50'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
                {pro && !hasPro && <Lock className="h-4 w-4 text-gray-400" />}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        {/* Aba Aprender */}
        {activeTab === 'learn' && (
          <div className="space-y-8 sm:space-y-12 w-full">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Aprenda com Carinho e Compreensão
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
                Compreenda melhor os diferentes transtornos mentais e descubra como apoiar 
                pessoas queridas e colegas de trabalho com amor, paciência e conhecimento.
              </p>
            </div>

            {/* Botão para adicionar transtorno customizado */}
            <div className="text-center">
              <button
                onClick={() => setShowAddDisorder(true)}
                className="inline-flex items-center space-x-2 px-4 sm:px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-xl hover:from-green-600 hover:to-teal-700 transition-all shadow-lg text-sm sm:text-base"
              >
                <UserPlus className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Não encontrou seu transtorno? Adicione aqui</span>
              </button>
            </div>

            {/* Transtornos em formato de balões */}
            <div className="relative w-full">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
                {mentalDisorders.map((disorder, index) => (
                  <div
                    key={disorder.id}
                    className={`relative ${
                      index % 2 === 0 ? 'mt-0' : 'mt-4 sm:mt-8'
                    } ${
                      index % 4 === 1 || index % 4 === 2 ? 'lg:mt-12' : 'lg:mt-0'
                    }`}
                  >
                    <button
                      onClick={() => openDisorderModal(disorder)}
                      className={`w-full aspect-square bg-gradient-to-br ${getDisorderColor(disorder.id)} rounded-full p-4 sm:p-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group relative overflow-hidden`}
                    >
                      {/* Efeito de brilho */}
                      <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
                        <div className="mb-2 sm:mb-3">
                          {getDisorderIcon(disorder.id)}
                        </div>
                        <h3 className="text-white font-bold text-xs sm:text-sm md:text-base leading-tight px-1">
                          {disorder.name}
                        </h3>
                      </div>
                      
                      {/* Indicador de clique */}
                      <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-5 h-5 sm:w-6 sm:h-6 bg-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight className="h-2 w-2 sm:h-3 sm:w-3 text-white" />
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Transtornos customizados do usuário */}
            {userData.customDisorders && userData.customDisorders.length > 0 && (
              <div className="space-y-6 w-full">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 text-center">
                  Seus Transtornos Personalizados
                </h3>
                <div className="grid gap-4 sm:gap-6 max-w-4xl mx-auto">
                  {userData.customDisorders.map((disorder) => (
                    <div key={disorder.id} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100 w-full">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                            {disorder.name}
                          </h4>
                          <p className="text-sm text-gray-600 mb-2">
                            {disorder.isForSelf ? 'Para mim' : `Para: ${disorder.relationName}`}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                            Personalizado
                          </span>
                          {disorder.aiGenerated && (
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                              IA Pesquisou
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {disorder.description && (
                        <p className="text-gray-700 mb-4 text-sm sm:text-base">{disorder.description}</p>
                      )}
                      
                      {disorder.symptoms && disorder.symptoms.length > 0 && (
                        <div className="mb-4">
                          <h5 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Sintomas observados:</h5>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {disorder.symptoms.map((symptom, index) => (
                              <li key={index}>{symptom}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {disorder.personalTips && disorder.personalTips.length > 0 && (
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Dicas personalizadas:</h5>
                          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                            {disorder.personalTips.map((tip, index) => (
                              <li key={index}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Seção de Avaliações - APENAS na aba Aprender */}
            <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-12 sm:py-16 w-full rounded-3xl">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8 sm:mb-12">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    O que nossos usuários dizem
                  </h2>
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-6 sm:mb-8">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                      <span className="text-xl sm:text-2xl font-bold text-gray-900">+5.000</span>
                      <span className="text-gray-600 text-sm sm:text-base">usuários ativos</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex">
                        {[1,2,3,4,5].map((star) => (
                          <Star key={star} className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <span className="text-xl sm:text-2xl font-bold text-gray-900">5.0</span>
                      <span className="text-gray-600 text-sm sm:text-base">de avaliação</span>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {[
                    {
                      name: "Maria",
                      age: "34 anos",
                      relation: "Filho João (TDAH)",
                      content: "O LidarBem mudou completamente nossa rotina familiar. Finalmente consegui entender melhor meu filho e criar estratégias que realmente funcionam. A IA é incrivelmente acolhedora!",
                      rating: 5
                    },
                    {
                      name: "Carlos",
                      age: "42 anos", 
                      relation: "Filha Ana (TEA)",
                      content: "Depois de anos tentando compreender minha filha, encontrei no LidarBem as respostas que precisava. O cronograma de medicamentos é fantástico!",
                      rating: 5
                    },
                    {
                      name: "Ana Lucia",
                      age: "28 anos",
                      relation: "Colega Marina (Ansiedade)",
                      content: "Aprendi como apoiar melhor minha colega que tem ansiedade. O suporte é excepcional e muito humano. Recomendo para todos!",
                      rating: 5
                    }
                  ].map((testimonial, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 w-full">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed italic text-sm sm:text-base">
                        "{testimonial.content}"
                      </p>
                      <div className="border-t border-gray-100 pt-4">
                        <p className="font-semibold text-gray-900 text-sm sm:text-base">{testimonial.name}, {testimonial.age}</p>
                        <p className="text-xs sm:text-sm text-gray-600">{testimonial.relation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Aba Dicas Personalizadas */}
        {activeTab === 'tips' && (
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Dicas Personalizadas
              </h2>
              {!hasPro ? (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto">
                  <div className="flex items-center justify-center space-x-3 text-yellow-800">
                    <Lock className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                    <span className="text-base sm:text-lg font-medium text-center">Upgrade para Pro para acessar dicas personalizadas</span>
                  </div>
                </div>
              ) : (
                <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed px-4">
                  Dicas personalizadas baseadas nas suas respostas do quiz
                </p>
              )}
            </div>

            {hasPro && (
              <div className="max-w-4xl mx-auto w-full">
                {/* Dicas para casa */}
                <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-6 border border-gray-100">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Home className="h-6 w-6 mr-3 text-blue-600" />
                    Dicas para Casa
                  </h3>
                  <div className="grid gap-4 sm:gap-6">
                    <div className="bg-blue-50 rounded-xl p-4 sm:p-6">
                      <h4 className="font-semibold text-blue-900 mb-3">Organização do Ambiente</h4>
                      <ul className="space-y-2 text-blue-800 text-sm sm:text-base">
                        <li>• Mantenha um local específico para cada item importante</li>
                        <li>• Use lembretes visuais e alarmes para tarefas importantes</li>
                        <li>• Crie uma rotina matinal e noturna estruturada</li>
                        <li>• Organize um espaço calmo para momentos de relaxamento</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4 sm:p-6">
                      <h4 className="font-semibold text-green-900 mb-3">Bem-estar Pessoal</h4>
                      <ul className="space-y-2 text-green-800 text-sm sm:text-base">
                        <li>• Pratique exercícios de respiração quando se sentir ansioso</li>
                        <li>• Mantenha um diário para expressar seus sentimentos</li>
                        <li>• Estabeleça limites saudáveis com família e amigos</li>
                        <li>• Reserve tempo para atividades que trazem prazer</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Dicas para trabalho */}
                <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                    <Target className="h-6 w-6 mr-3 text-purple-600" />
                    Dicas para o Trabalho
                  </h3>
                  <div className="grid gap-4 sm:gap-6">
                    <div className="bg-purple-50 rounded-xl p-4 sm:p-6">
                      <h4 className="font-semibold text-purple-900 mb-3">Produtividade</h4>
                      <ul className="space-y-2 text-purple-800 text-sm sm:text-base">
                        <li>• Divida tarefas grandes em etapas menores e gerenciáveis</li>
                        <li>• Use técnicas como Pomodoro para manter o foco</li>
                        <li>• Mantenha uma lista de prioridades atualizada</li>
                        <li>• Comunique suas necessidades ao supervisor quando necessário</li>
                      </ul>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4 sm:p-6">
                      <h4 className="font-semibold text-orange-900 mb-3">Relacionamentos Profissionais</h4>
                      <ul className="space-y-2 text-orange-800 text-sm sm:text-base">
                        <li>• Seja transparente sobre suas necessidades de forma profissional</li>
                        <li>• Busque apoio de colegas de confiança</li>
                        <li>• Participe de grupos de apoio ou redes profissionais</li>
                        <li>• Pratique técnicas de comunicação assertiva</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Aba Cronograma de Remédios */}
        {activeTab === 'medications' && (
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Cronograma de Medicamentos
                </h2>
                {!hasPro ? (
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4">
                    <div className="flex items-center space-x-3 text-yellow-800">
                      <Lock className="h-5 w-5 flex-shrink-0" />
                      <span className="font-medium text-sm sm:text-base">Upgrade para Pro para gerenciar seus medicamentos</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-base sm:text-lg lg:text-xl text-gray-600">Organize e acompanhe seus medicamentos com cuidado</p>
                )}
              </div>
              
              {hasPro && (
                <button
                  onClick={() => setShowAddMed(true)}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 sm:px-6 py-3 rounded-xl hover:from-blue-600 hover:to-purple-700 flex items-center justify-center space-x-2 shadow-lg text-sm sm:text-base"
                >
                  <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Adicionar Medicamento</span>
                </button>
              )}
            </div>

            {hasPro && (
              <>
                {/* Lista de Medicações */}
                <div className="space-y-4 sm:space-y-6 w-full">
                  {(userData.medications || []).length === 0 ? (
                    <div className="text-center py-12 sm:py-16">
                      <Calendar className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-6" />
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-500 mb-2">
                        Nenhum medicamento cadastrado
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base px-4">
                        Adicione seus medicamentos para começar a organizar sua rotina
                      </p>
                    </div>
                  ) : (
                    (userData.medications || []).map((med) => (
                      <div
                        key={med.id}
                        className={`bg-white rounded-2xl shadow-lg p-4 sm:p-6 border-l-4 transition-all duration-200 hover:shadow-xl w-full ${
                          med.completed ? 'border-green-500 bg-green-50/30' : 'border-blue-500'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
                          <div className="flex-1">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                              {med.name}
                            </h3>
                            <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-gray-600 mb-3">
                              <div className="flex items-center space-x-2">
                                <Clock className="h-4 w-4 flex-shrink-0" />
                                <span className="font-medium">{med.time}</span>
                              </div>
                              <span className="bg-gray-100 px-3 py-1 rounded-full">{med.dosage}</span>
                              <span className="bg-blue-100 px-3 py-1 rounded-full text-blue-700">{med.frequency}</span>
                            </div>
                            {med.notes && (
                              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                {med.notes}
                              </p>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-end space-x-2 sm:space-x-3">
                            <button
                              onClick={() => toggleMedicationNotification(med.id)}
                              className={`p-2 sm:p-3 rounded-xl transition-all ${
                                med.notificationEnabled
                                  ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                              title={med.notificationEnabled ? 'Notificações ativadas' : 'Notificações desativadas'}
                            >
                              {med.notificationEnabled ? (
                                <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                              ) : (
                                <BellOff className="h-4 w-4 sm:h-5 sm:w-5" />
                              )}
                            </button>
                            <button
                              onClick={() => editMedication(med.id)}
                              className="p-2 sm:p-3 rounded-xl bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-all"
                            >
                              <Edit3 className="h-4 w-4 sm:h-5 sm:w-5" />
                            </button>
                            <button
                              onClick={() => toggleMedication(med.id)}
                              className={`p-2 sm:p-3 rounded-xl transition-all ${
                                med.completed
                                  ? 'bg-green-100 text-green-600 hover:bg-green-200'
                                  : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600'
                              }`}
                            >
                              <Check className="h-4 w-4 sm:h-5 sm:w-5" />
                            </button>
                            <button
                              onClick={() => removeMedication(med.id)}
                              className="p-2 sm:p-3 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition-all"
                            >
                              <X className="h-4 w-4 sm:h-5 sm:w-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Modal Adicionar/Editar Medicação */}
                {showAddMed && (
                  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
                      <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
                        {editingMedication ? 'Editar Medicamento' : 'Adicionar Medicamento'}
                      </h3>
                      
                      <div className="space-y-4">
                        <input
                          type="text"
                          placeholder="Nome do medicamento"
                          value={newMedication.name}
                          onChange={(e) => setNewMedication({...newMedication, name: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                        />
                        
                        <input
                          type="text"
                          placeholder="Dosagem (ex: 10mg)"
                          value={newMedication.dosage}
                          onChange={(e) => setNewMedication({...newMedication, dosage: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                        />
                        
                        <input
                          type="text"
                          placeholder="Frequência (ex: 2x ao dia)"
                          value={newMedication.frequency}
                          onChange={(e) => setNewMedication({...newMedication, frequency: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                        />
                        
                        <input
                          type="time"
                          value={newMedication.time}
                          onChange={(e) => setNewMedication({...newMedication, time: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                        />
                        
                        <textarea
                          placeholder="Observações (opcional)"
                          value={newMedication.notes}
                          onChange={(e) => setNewMedication({...newMedication, notes: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                          rows={3}
                        />

                        <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-xl">
                          <input
                            type="checkbox"
                            id="notificationEnabled"
                            checked={newMedication.notificationEnabled}
                            onChange={(e) => setNewMedication({...newMedication, notificationEnabled: e.target.checked})}
                            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                          />
                          <label htmlFor="notificationEnabled" className="text-sm text-gray-700 flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-blue-600" />
                            <span>Ativar notificações no horário</span>
                          </label>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-8">
                        <button
                          onClick={() => {
                            setShowAddMed(false);
                            setEditingMedication(null);
                            setNewMedication({ name: '', dosage: '', frequency: '', time: '', notes: '', notificationEnabled: false });
                          }}
                          className="w-full sm:flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all text-sm sm:text-base"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={editingMedication ? updateMedication : addMedication}
                          className="w-full sm:flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all text-sm sm:text-base"
                        >
                          {editingMedication ? 'Atualizar' : 'Adicionar'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Aba Planos */}
        {activeTab === 'plans' && (
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Escolha o Plano Ideal para Você
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 px-4">
                Desbloqueie todo o potencial do LidarBem com recursos avançados
              </p>
              
              {/* Oferta Especial */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto mb-6 sm:mb-8 shadow-xl">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <Timer className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="text-lg sm:text-xl font-bold">OFERTA POR TEMPO LIMITADO!</span>
                </div>
                <p className="text-base sm:text-lg">
                  De <span className="line-through">R$ 59,90</span> por apenas{' '}
                  <span className="text-xl sm:text-2xl font-bold">R$ 29,90</span>/mês
                </p>
                <p className="text-sm opacity-90 mt-2">
                  Economize 50% no seu primeiro mês!
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
              {/* Plano Gratuito */}
              <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 border-2 border-gray-200 w-full">
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Plano Gratuito</h3>
                  <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">R$ 0</div>
                  <div className="text-gray-500">para sempre</div>
                </div>
                
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Acesso completo ao conteúdo educativo</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Informações detalhadas sobre transtornos</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Acesso à comunidade</span>
                  </li>
                  <li className="flex items-center">
                    <X className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-500 text-sm sm:text-base">Cronograma de medicamentos</span>
                  </li>
                  <li className="flex items-center">
                    <X className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-500 text-sm sm:text-base">IA Assistente especializada</span>
                  </li>
                  <li className="flex items-center">
                    <X className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-500 text-sm sm:text-base">Dicas personalizadas</span>
                  </li>
                </ul>
                
                <button
                  disabled={userData.plan.type === 'free'}
                  className="w-full py-3 sm:py-4 px-6 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all text-sm sm:text-base"
                >
                  {userData.plan.type === 'free' ? 'Plano Atual' : 'Voltar ao Gratuito'}
                </button>
              </div>

              {/* Plano Pro */}
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl p-6 sm:p-8 text-white relative overflow-hidden w-full">
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                  <Crown className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-300" />
                </div>
                
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold mb-4">Plano Pro</h3>
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-xl sm:text-2xl line-through opacity-75">R$ 59,90</span>
                    <span className="text-3xl sm:text-4xl font-bold">R$ 29,90</span>
                  </div>
                  <div className="text-blue-100">por mês</div>
                  <div className="bg-white/20 rounded-full px-3 sm:px-4 py-1 text-xs sm:text-sm font-medium mt-3 inline-block">
                    50% OFF - Oferta Limitada!
                  </div>
                </div>
                
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-300 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Tudo do plano gratuito</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-300 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Cronograma inteligente de medicamentos</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-300 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">IA Assistente 24/7 especializada</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-300 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Suporte prioritário e personalizado</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-green-300 mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base">Dicas personalizadas para casa e trabalho</span>
                  </li>
                </ul>
                
                <button
                  onClick={activatePro}
                  disabled={hasPro}
                  className="w-full py-3 sm:py-4 px-6 bg-white text-blue-600 rounded-xl hover:bg-gray-50 font-bold text-base sm:text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                >
                  {hasPro ? 'Plano Ativo ✨' : 'Ativar Pro Agora'}
                </button>
                
                {hasPro && userData.plan.expiresAt && (
                  <p className="text-center text-blue-100 text-xs sm:text-sm mt-4">
                    Válido até {userData.plan.expiresAt.toLocaleDateString('pt-BR')}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Aba IA Assistente */}
        {activeTab === 'ai' && (
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                IA Assistente Especializada
              </h2>
              {!hasPro ? (
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-4 sm:p-6 max-w-2xl mx-auto">
                  <div className="flex items-center justify-center space-x-3 text-yellow-800">
                    <Lock className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                    <span className="text-base sm:text-lg font-medium text-center">Upgrade para Pro para conversar com nossa IA especializada</span>
                  </div>
                </div>
              ) : (
                <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed px-4">
                  Converse com nossa IA especializada em saúde mental, treinada para acolher, 
                  compreender e oferecer orientações com carinho e profissionalismo.
                </p>
              )}
            </div>

            {hasPro && (
              <div className="max-w-4xl mx-auto w-full">
                {/* Input de mensagem */}
                <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 border border-gray-100 w-full">
                  <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                    <input
                      type="text"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Conte-me como posso ajudar você hoje..."
                      className="flex-1 px-4 py-3 sm:py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base sm:text-lg transition-all"
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!chatMessage.trim()}
                      className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 font-medium shadow-lg transition-all text-sm sm:text-base"
                    >
                      <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                      <span>Enviar</span>
                    </button>
                  </div>
                </div>

                {/* Histórico de conversas */}
                <div className="space-y-4 sm:space-y-6 w-full">
                  {(userData.chatHistory || []).length === 0 ? (
                    <div className="text-center py-12 sm:py-16">
                      <MessageCircle className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-6" />
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-500 mb-2">
                        Olá{userData.userName ? `, ${userData.userName}` : ''}! Como posso ajudar você hoje?
                      </h3>
                      <p className="text-gray-400 max-w-md mx-auto leading-relaxed text-sm sm:text-base px-4">
                        Estou aqui para acolher suas dúvidas sobre saúde mental com carinho e compreensão. 
                        Faça uma pergunta para começarmos nossa conversa.
                      </p>
                    </div>
                  ) : (
                    (userData.chatHistory || []).map((chat) => (
                      <div key={chat.id} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 border border-gray-100 w-full">
                        {/* Pergunta do usuário */}
                        <div className="mb-4 sm:mb-6">
                          <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-blue-600 font-semibold text-xs sm:text-sm">Você</span>
                            </div>
                            <span className="text-xs sm:text-sm text-gray-500">
                              {chat.timestamp.toLocaleString('pt-BR')}
                            </span>
                          </div>
                          <p className="text-gray-900 ml-11 sm:ml-13 text-base sm:text-lg leading-relaxed">{chat.message}</p>
                        </div>

                        {/* Resposta da IA */}
                        <div className="border-t border-gray-100 pt-4 sm:pt-6">
                          <div className="flex items-center space-x-3 mb-3 sm:mb-4">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                              <Brain className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                            </div>
                            <span className="text-xs sm:text-sm text-gray-500">IA Assistente LidarBem</span>
                          </div>
                          <p className="text-gray-700 ml-11 sm:ml-13 text-base sm:text-lg leading-relaxed">{chat.response}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Aba Comunidade */}
        {activeTab === 'community' && (
          <div className="space-y-6 sm:space-y-8 w-full">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Comunidade LidarBem
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed px-4">
                Conecte-se com outras pessoas, compartilhe experiências e encontre apoio mútuo
              </p>
            </div>

            {userData.isLoggedIn ? (
              <>
                {/* Criar novo post */}
                <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100 w-full">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    {userData.profilePhoto ? (
                      <img 
                        src={userData.profilePhoto} 
                        alt="Foto de perfil" 
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-blue-200 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-semibold text-sm sm:text-base">
                          {userData.userName?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <textarea
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        placeholder="Compartilhe sua experiência, dúvida ou palavra de apoio..."
                        className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-sm sm:text-base"
                        rows={3}
                      />
                      <div className="flex justify-end mt-3">
                        <button
                          onClick={addCommunityPost}
                          disabled={!newPost.trim()}
                          className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm sm:text-base"
                        >
                          Publicar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Posts da comunidade */}
                <div className="space-y-4 sm:space-y-6 w-full">
                  {(userData.communityPosts || []).length === 0 ? (
                    <div className="text-center py-12 sm:py-16">
                      <MessageSquare className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-6" />
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-500 mb-2">
                        Seja o primeiro a compartilhar
                      </h3>
                      <p className="text-gray-400 text-sm sm:text-base px-4">
                        Compartilhe sua experiência e ajude outros membros da comunidade
                      </p>
                    </div>
                  ) : (
                    (userData.communityPosts || []).map((post) => (
                      <div key={post.id} className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100 w-full">
                        {/* Header do post */}
                        <div className="flex items-start space-x-3 sm:space-x-4 mb-4">
                          {post.authorPhoto ? (
                            <img 
                              src={post.authorPhoto} 
                              alt="Foto de perfil" 
                              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-blue-200 flex-shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-semibold text-sm sm:text-base">
                                {post.author.charAt(0).toUpperCase()}
                              </span>
                            </div>
                          )}
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 text-sm sm:text-base">{post.author}</p>
                            <p className="text-xs sm:text-sm text-gray-500">
                              {post.timestamp.toLocaleString('pt-BR')}
                            </p>
                          </div>
                        </div>

                        {/* Conteúdo do post */}
                        <p className="text-gray-700 mb-4 text-sm sm:text-base leading-relaxed">{post.content}</p>

                        {/* Ações do post */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center space-x-4 sm:space-x-6">
                            <button
                              onClick={() => likePost(post.id)}
                              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
                            >
                              <ThumbsUp className="h-4 w-4 sm:h-5 sm:w-5" />
                              <span className="text-sm sm:text-base">{post.likes}</span>
                            </button>
                            <button
                              onClick={() => setCommentingPost(commentingPost === post.id ? null : post.id)}
                              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
                            >
                              <Reply className="h-4 w-4 sm:h-5 sm:w-5" />
                              <span className="text-sm sm:text-base">{post.comments.length}</span>
                            </button>
                          </div>
                        </div>

                        {/* Comentários */}
                        {post.comments.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                            {post.comments.map((comment) => (
                              <div key={comment.id} className="flex items-start space-x-3">
                                <div className="w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-white font-semibold text-xs">
                                    {comment.author.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900 text-sm">{comment.author}</p>
                                  <p className="text-gray-700 text-sm">{comment.content}</p>
                                  <p className="text-xs text-gray-500 mt-1">
                                    {comment.timestamp.toLocaleString('pt-BR')}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Input de comentário */}
                        {commentingPost === post.id && (
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <div className="flex space-x-3">
                              <input
                                type="text"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Escreva um comentário..."
                                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                                onKeyPress={(e) => e.key === 'Enter' && addComment(post.id)}
                              />
                              <button
                                onClick={() => addComment(post.id)}
                                disabled={!newComment.trim()}
                                className="px-4 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm"
                              >
                                Enviar
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </>
            ) : (
              <div className="text-center py-12 sm:py-16">
                <MessageSquare className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-6" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-500 mb-4">
                  Faça login para participar da comunidade
                </h3>
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg text-sm sm:text-base"
                >
                  Entrar agora
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Aviso de Emergência */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 border-t border-red-100 py-8 sm:py-12 w-full">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="h-8 w-8 sm:h-10 sm:w-10 text-red-600 mr-3" />
            <h2 className="text-xl sm:text-2xl font-bold text-red-800">Em caso de emergência</h2>
          </div>
          
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-red-200 max-w-2xl mx-auto">
            <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
              Se você ou alguém que você conhece está em crise, ligue para o CVV (Centro de Valorização da Vida) no <strong>188</strong> ou SAMU <strong>192</strong>. O atendimento é gratuito e disponível 24 horas.
            </p>
            
            <div className="bg-red-50 rounded-xl p-4 mb-6">
              <p className="text-red-800 font-semibold text-sm sm:text-base">
                CVV - Centro de Valorização da Vida: <span className="text-xl">188</span> (24h, gratuito)
              </p>
            </div>
            
            <p className="text-gray-600 text-xs sm:text-sm italic">
              Este aplicativo tem fins educacionais. Para casos urgentes, procure ajuda profissional.
            </p>
          </div>
        </div>
      </section>

      {/* Modal para adicionar transtorno customizado */}
      {showAddDisorder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
              Adicionar Transtorno Personalizado
            </h3>
            
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do transtorno ou dificuldade
                </label>
                <input
                  type="text"
                  value={newDisorder.name}
                  onChange={(e) => setNewDisorder({...newDisorder, name: e.target.value})}
                  placeholder="Ex: Dislexia, Síndrome de Tourette, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Este transtorno é para:
                </label>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={() => setNewDisorder({...newDisorder, isForSelf: true})}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all text-sm sm:text-base ${
                      newDisorder.isForSelf
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    Para mim
                  </button>
                  <button
                    onClick={() => setNewDisorder({...newDisorder, isForSelf: false})}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all text-sm sm:text-base ${
                      !newDisorder.isForSelf
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    Para familiar/colega
                  </button>
                </div>
              </div>

              {!newDisorder.isForSelf && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da pessoa (familiar, colega, etc.)
                  </label>
                  <input
                    type="text"
                    value={newDisorder.relationName}
                    onChange={(e) => setNewDisorder({...newDisorder, relationName: e.target.value})}
                    placeholder="Ex: Meu filho Pedro, Minha colega Ana, etc."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição (opcional - se deixar vazio, nossa IA pesquisará sobre o transtorno)
                </label>
                <textarea
                  value={newDisorder.description}
                  onChange={(e) => setNewDisorder({...newDisorder, description: e.target.value})}
                  placeholder="Descreva brevemente o transtorno ou deixe vazio para nossa IA pesquisar..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sintomas observados (opcional - separe por vírgula)
                </label>
                <textarea
                  value={newDisorder.symptoms}
                  onChange={(e) => setNewDisorder({...newDisorder, symptoms: e.target.value})}
                  placeholder="Ex: Dificuldade de concentração, Inquietação, Esquecimento frequente"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dicas que funcionam (opcional - separe por vírgula)
                </label>
                <textarea
                  value={newDisorder.personalTips}
                  onChange={(e) => setNewDisorder({...newDisorder, personalTips: e.target.value})}
                  placeholder="Ex: Rotina estruturada, Pausas frequentes, Ambiente calmo"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
                  rows={3}
                />
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-blue-800 text-sm">
                  <strong>💡 Dica:</strong> Nossa IA irá {newDisorder.isForSelf ? 'gerar dicas personalizadas para você se auto-ajudar' : 'gerar dicas específicas para apoiar seu familiar/colega'} com base no transtorno informado de forma humanitária.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mt-8">
              <button
                onClick={() => setShowAddDisorder(false)}
                className="w-full sm:flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all text-sm sm:text-base"
              >
                Cancelar
              </button>
              <button
                onClick={addCustomDisorder}
                className="w-full sm:flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all text-sm sm:text-base"
              >
                Adicionar Transtorno
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Email */}
      {showEmailConfirmation && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="text-center mb-6">
              <Mail className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
                Confirme seu email
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Enviamos um código de confirmação para {userData.userEmail}
              </p>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                value={confirmationCode}
                onChange={(e) => setConfirmationCode(e.target.value)}
                placeholder="Digite o código de 6 dígitos"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-center text-lg font-mono"
                maxLength={6}
              />
              
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-blue-800 text-sm text-center">
                  Código de demonstração: <strong>123456</strong>
                </p>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2 mt-6">
              <button
                onClick={confirmEmail}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all text-sm sm:text-base"
              >
                Confirmar Email
              </button>
              <button
                onClick={() => setShowEmailConfirmation(false)}
                className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all text-sm sm:text-base"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Foto de Perfil */}
      {showProfilePhoto && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="text-center mb-6">
              <Camera className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
                Adicionar foto de perfil
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Adicione uma foto para personalizar seu perfil na comunidade
              </p>
            </div>
            
            <div className="space-y-4">
              <input
                type="url"
                value={profilePhotoUrl}
                onChange={(e) => setProfilePhotoUrl(e.target.value)}
                placeholder="Cole o link da sua foto aqui"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm sm:text-base"
              />
              
              {profilePhotoUrl && (
                <div className="text-center">
                  <img 
                    src={profilePhotoUrl} 
                    alt="Preview" 
                    className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-blue-200"
                    onError={() => setProfilePhotoUrl('')}
                  />
                </div>
              )}
              
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-600 text-sm text-center">
                  Você pode pular esta etapa e adicionar uma foto depois
                </p>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2 mt-6">
              <button
                onClick={addProfilePhoto}
                disabled={!profilePhotoUrl}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm sm:text-base"
              >
                Adicionar Foto
              </button>
              <button
                onClick={() => setShowProfilePhoto(false)}
                className="w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all text-sm sm:text-base"
              >
                Pular por agora
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
      />

      <DisorderModal
        disorder={selectedDisorderForModal}
        isOpen={showDisorderModal}
        onClose={() => setShowDisorderModal(false)}
      />
    </div>
  );
}
