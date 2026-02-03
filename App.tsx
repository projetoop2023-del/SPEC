
import React, { useState, useEffect, useCallback } from 'react';
import { User, UserRole, Evaluation, EvaluationStatus, Question, Category } from './types';
import { INITIAL_CATEGORIES, INITIAL_QUESTIONS } from './constants';
import UserManagement from './components/UserManagement';
import EvaluationForm from './components/EvaluationForm';
import RankingBoard from './components/RankingBoard';
import QuestionManagement from './components/QuestionManagement';
import { LayoutDashboard, Users, ClipboardCheck, Trophy, Settings, LogOut, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'evaluations' | 'ranking' | 'settings'>('dashboard');
  const [selectedEvaluationId, setSelectedEvaluationId] = useState<string | null>(null);

  // Initialize data from localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem('elite_users');
    const savedEvaluations = localStorage.getItem('elite_evaluations');
    const savedQuestions = localStorage.getItem('elite_questions');
    const savedCategories = localStorage.getItem('elite_categories');

    if (savedUsers) setUsers(JSON.parse(savedUsers));
    else {
      // Default Supervisor
      const admin: User = { id: '1', name: 'Admin Supervisor', email: 'admin@elite.com', role: UserRole.SUPERVISOR };
      setUsers([admin]);
      localStorage.setItem('elite_users', JSON.stringify([admin]));
    }

    if (savedEvaluations) setEvaluations(JSON.parse(savedEvaluations));
    if (savedQuestions) setQuestions(JSON.parse(savedQuestions));
    if (savedCategories) setCategories(JSON.parse(savedCategories));
  }, []);

  // Persistence effects
  useEffect(() => { localStorage.setItem('elite_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('elite_evaluations', JSON.stringify(evaluations)); }, [evaluations]);
  useEffect(() => { localStorage.setItem('elite_questions', JSON.stringify(questions)); }, [questions]);
  useEffect(() => { localStorage.setItem('elite_categories', JSON.stringify(categories)); }, [categories]);

  const handleLogin = (user: User) => setCurrentUser(user);
  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  const saveEvaluation = (evaluation: Evaluation) => {
    setEvaluations(prev => {
      const exists = prev.find(e => e.id === evaluation.id);
      if (exists) return prev.map(e => e.id === evaluation.id ? evaluation : e);
      return [...prev, evaluation];
    });
    setSelectedEvaluationId(null);
    setActiveTab('evaluations');
  };

  const startNewEvaluation = () => {
    setSelectedEvaluationId('new');
    setActiveTab('evaluations');
  };

  const editEvaluation = (id: string) => {
    setSelectedEvaluationId(id);
    setActiveTab('evaluations');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-500 rounded-full mb-4">
              <Trophy className="text-white w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">Elite em Campo</h1>
            <p className="text-slate-500">Sistema de Pontuação e Avaliação</p>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Selecione um usuário para entrar</p>
            {users.map(user => (
              <button
                key={user.id}
                onClick={() => handleLogin(user)}
                className="w-full flex items-center justify-between p-4 border-2 border-slate-100 rounded-xl hover:border-amber-500 hover:bg-amber-50 transition-all group"
              >
                <div className="text-left">
                  <div className="font-bold text-slate-700">{user.name}</div>
                  <div className="text-xs text-slate-400">{user.role}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-amber-500" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const isSupervisor = currentUser.role === UserRole.SUPERVISOR;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10 px-2">
          <Trophy className="text-amber-500 w-8 h-8" />
          <span className="font-bold text-white text-xl tracking-tight">Elite Campo</span>
        </div>

        <nav className="flex-1 space-y-2">
          <NavButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={20}/>} label="Dashboard" />
          <NavButton active={activeTab === 'ranking'} onClick={() => setActiveTab('ranking')} icon={<Trophy size={20}/>} label="Ranking Mensal" />
          <NavButton active={activeTab === 'evaluations'} onClick={() => setActiveTab('evaluations')} icon={<ClipboardCheck size={20}/>} label="Avaliações" />
          {isSupervisor && (
            <>
              <NavButton active={activeTab === 'users'} onClick={() => setActiveTab('users')} icon={<Users size={20}/>} label="Usuários" />
              <NavButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings size={20}/>} label="Perguntas" />
            </>
          )}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500 truncate">{currentUser.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            <LogOut size={20} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-h-screen">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <header>
              <h2 className="text-3xl font-bold text-slate-800">Bem-vindo, {currentUser.name}</h2>
              <p className="text-slate-500">Resumo da performance do time Elite em Campo.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-500 text-sm font-medium">Total de Avaliações</p>
                <p className="text-4xl font-bold text-slate-800 mt-2">{evaluations.length}</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-500 text-sm font-medium">Média Global</p>
                <p className="text-4xl font-bold text-amber-500 mt-2">
                  {evaluations.length > 0 ? (evaluations.reduce((acc, curr) => acc + curr.totalScore, 0) / evaluations.length).toFixed(1) : 0}
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <p className="text-slate-500 text-sm font-medium">Vendedores Ativos</p>
                <p className="text-4xl font-bold text-slate-800 mt-2">{users.filter(u => u.role === UserRole.VENDEDOR).length}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-slate-800">Avaliações Recentes</h3>
                {isSupervisor && (
                  <button 
                    onClick={startNewEvaluation}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg font-semibold transition-all shadow-md shadow-amber-200"
                  >
                    Nova Avaliação
                  </button>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 text-sm">
                      <th className="pb-4 font-semibold">Vendedor</th>
                      <th className="pb-4 font-semibold">Data</th>
                      <th className="pb-4 font-semibold">Pontos</th>
                      <th className="pb-4 font-semibold">Status</th>
                      <th className="pb-4 font-semibold text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {evaluations.slice(-5).reverse().map(ev => {
                      const vendor = users.find(u => u.id === ev.vendedorId);
                      return (
                        <tr key={ev.id} className="group hover:bg-slate-50/50">
                          <td className="py-4 font-medium text-slate-700">{vendor?.name || 'Unknown'}</td>
                          <td className="py-4 text-slate-500">{new Date(ev.date).toLocaleDateString()}</td>
                          <td className="py-4 font-bold text-slate-800">{ev.totalScore}</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              ev.status === EvaluationStatus.FINALIZED ? 'bg-green-100 text-green-700' :
                              ev.status === EvaluationStatus.EDIT ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {ev.status}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <button 
                              onClick={() => editEvaluation(ev.id)}
                              className="text-amber-600 hover:text-amber-700 font-semibold text-sm"
                            >
                              Ver Detalhes
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {evaluations.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-10 text-center text-slate-400">Nenhuma avaliação registrada ainda.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ranking' && (
          <RankingBoard evaluations={evaluations} users={users} />
        )}

        {activeTab === 'users' && isSupervisor && (
          <UserManagement 
            users={users} 
            onAddUser={(user) => setUsers([...users, user])} 
            onDeleteUser={(id) => setUsers(users.filter(u => u.id !== id))}
          />
        )}

        {activeTab === 'evaluations' && (
          selectedEvaluationId ? (
            <EvaluationForm 
              evaluationId={selectedEvaluationId === 'new' ? null : selectedEvaluationId}
              vendedores={users.filter(u => u.role === UserRole.VENDEDOR)}
              supervisor={currentUser}
              questions={questions}
              categories={categories}
              existingEvaluations={evaluations}
              onSave={saveEvaluation}
              onCancel={() => setSelectedEvaluationId(null)}
              isReadOnly={!isSupervisor}
            />
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">Histórico de Avaliações</h2>
                  <p className="text-slate-500">Gerencie todas as avaliações do time.</p>
                </div>
                {isSupervisor && (
                  <button 
                    onClick={startNewEvaluation}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-amber-100 flex items-center gap-2"
                  >
                    <ClipboardCheck size={20} />
                    Nova Avaliação
                  </button>
                )}
              </div>
              <div className="grid gap-4">
                {(currentUser.role === UserRole.SUPERVISOR ? evaluations : evaluations.filter(e => e.vendedorId === currentUser.id)).map(ev => {
                  const vendor = users.find(u => u.id === ev.vendedorId);
                  return (
                    <div key={ev.id} className="flex items-center justify-between p-5 border border-slate-100 rounded-xl hover:shadow-md transition-all group bg-white">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                          ev.totalScore >= 950 ? 'bg-amber-100 text-amber-600' : 
                          ev.totalScore >= 850 ? 'bg-slate-100 text-slate-600' :
                          'bg-orange-50 text-orange-600'
                        }`}>
                          {ev.totalScore}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{vendor?.name}</p>
                          <p className="text-sm text-slate-500">{new Date(ev.date).toLocaleString('pt-BR')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg ${
                          ev.status === EvaluationStatus.FINALIZED ? 'text-green-600 bg-green-50' : 'text-amber-600 bg-amber-50'
                        }`}>
                          {ev.status.replace('_', ' ')}
                        </span>
                        <button 
                          onClick={() => editEvaluation(ev.id)}
                          className="p-2 text-slate-400 hover:text-amber-600 transition-colors"
                        >
                          <ChevronRight size={24} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )
        )}

        {activeTab === 'settings' && isSupervisor && (
          <QuestionManagement 
            categories={categories} 
            questions={questions} 
            onUpdateQuestions={setQuestions} 
          />
        )}
      </main>
    </div>
  );
};

const NavButton: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
      active ? 'bg-amber-500 text-white shadow-lg shadow-amber-900/20' : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default App;
