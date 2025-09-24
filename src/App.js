import React, { useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  onSnapshot 
} from 'firebase/firestore';
import { auth, db } from './services/firebase';

// ========== ESTILOS GLOBAIS ==========
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #111827 0%, #1F2937 50%, #111827 100%)',
    color: 'white',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '0',
    margin: '0'
  },
  card: {
    background: 'rgba(31, 41, 55, 0.7)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '30px',
    margin: '20px'
  },
  button: {
    primary: {
      background: 'linear-gradient(135deg, #7C3AED, #3B82F6)',
      color: 'white',
      border: 'none',
      padding: '16px 24px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.3s ease'
    },
    secondary: {
      background: '#374151',
      color: 'white',
      border: 'none',
      padding: '16px 24px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.3s ease'
    }
  },
  input: {
    background: 'rgba(55, 65, 81, 0.5)',
    border: '1px solid #4B5563',
    borderRadius: '12px',
    padding: '16px',
    color: 'white',
    fontSize: '16px',
    width: '100%',
    marginBottom: '16px',
    outline: 'none'
  }
};

// ========== COMPONENTE LOADING ==========
const LoadingSpinner = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #111827 0%, #1F2937 50%, #111827 100%)'
  }}>
    <div style={{ textAlign: 'center' }}>
      <div style={{ 
        width: '50px', 
        height: '50px', 
        border: '4px solid #7C3AED', 
        borderTop: '4px solid transparent',
        borderRadius: '50%', 
        animation: 'spin 1s linear infinite',
        margin: '0 auto 16px' 
      }}></div>
      <p style={{ color: '#9CA3AF' }}>Carregando...</p>
    </div>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

// ========== TELA DE AUTENTICAÇÃO ==========
const AuthScreen = ({ isRegistering, setIsRegistering, handleAuth, loading, error }) => {
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    handleAuth(formData);
  };

  return (
    <div style={styles.container}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '100vh',
        padding: '20px'
      }}>
        <div style={{ 
          ...styles.card,
          width: '100%', 
          maxWidth: '400px'
        }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              background: 'linear-gradient(135deg, #7C3AED, #3B82F6)',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 15px',
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'white'
            }}>
              GB
            </div>
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold', 
              marginBottom: '8px',
              background: 'linear-gradient(135deg, #FFFFFF, #D1D5DB)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}>
              {isRegistering ? 'Criar Conta' : 'Bem-vindo'}
            </h1>
            <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
              {isRegistering ? 'Comece sua jornada conosco' : 'Faça login para continuar'}
            </p>
          </div>

          {/* Mensagem de erro */}
          {error && (
            <div style={{ 
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid #EF4444',
              color: '#FCA5A5',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          {/* Formulário */}
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Seu e-mail"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Sua senha"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              style={styles.input}
              required
              minLength={6}
            />
            
            {isRegistering && (
              <input
                type="password"
                placeholder="Confirme sua senha"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                style={styles.input}
                required
                minLength={6}
              />
            )}

            <button 
              type="submit" 
              disabled={loading}
              style={{
                ...styles.button.primary,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 10px 25px -5px rgba(124, 58, 237, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {loading ? 'Carregando...' : (isRegistering ? 'Criar Conta' : 'Entrar')}
            </button>
          </form>

          {/* Link para trocar entre login/cadastro */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
              {isRegistering ? 'Já tem uma conta?' : 'Não tem uma conta?'}
              <button 
                onClick={() => setIsRegistering(!isRegistering)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#7C3AED',
                  cursor: 'pointer',
                  marginLeft: '5px',
                  textDecoration: 'underline',
                  fontSize: '14px'
                }}
              >
                {isRegistering ? 'Faça login' : 'Cadastre-se'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== TELA DE SELEÇÃO DE NEGÓCIO ==========
const BusinessSelectionScreen = ({ setBusinessType, handleSignOut }) => {
  const businessOptions = [
    {
      id: 'barbearia',
      title: 'Barbearia',
      description: 'Corte masculino, barba e cuidados',
      icon: '✂️',
      color: '#3B82F6'
    },
    {
      id: 'salao',
      title: 'Salão de Beleza',
      description: 'Cabelo, maquiagem e tratamentos',
      icon: '💇‍♀️',
      color: '#EC4899'
    },
    {
      id: 'estetica',
      title: 'Clínica de Estética',
      description: 'Procedimentos avançados e terapias',
      icon: '✨',
      color: '#10B981'
    }
  ];

  return (
    <div style={styles.container}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '100vh',
        padding: '20px'
      }}>
        <div style={{ width: '100%', maxWidth: '1000px', textAlign: 'center' }}>
          
          {/* Título */}
          <div style={{ marginBottom: '60px' }}>
            <h1 style={{ 
              fontSize: '48px', 
              fontWeight: 'bold', 
              marginBottom: '16px',
              background: 'linear-gradient(135deg, #FFFFFF, #D1D5DB)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}>
              Escolha Seu Negócio
            </h1>
            <p style={{ fontSize: '18px', color: '#9CA3AF' }}>
              Selecione o tipo de estabelecimento que melhor representa você
            </p>
          </div>

          {/* Cards de negócios */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '24px',
            marginBottom: '40px'
          }}>
            {businessOptions.map((business) => (
              <div
                key={business.id}
                style={{
                  ...styles.card,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = business.color;
                  e.currentTarget.style.transform = 'translateY(-5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                onClick={() => setBusinessType(business.id)}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '20px',
                  background: business.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  margin: '0 auto 20px'
                }}>
                  {business.icon}
                </div>
                <h3 style={{ 
                  fontSize: '24px', 
                  fontWeight: 'bold', 
                  marginBottom: '12px',
                  color: 'white'
                }}>
                  {business.title}
                </h3>
                <p style={{ color: '#9CA3AF', fontSize: '16px', lineHeight: '1.5' }}>
                  {business.description}
                </p>
              </div>
            ))}
          </div>

          {/* Botão de logout */}
          <button 
            onClick={handleSignOut}
            style={{
              background: 'none',
              border: 'none',
              color: '#9CA3AF',
              cursor: 'pointer',
              fontSize: '16px',
              textDecoration: 'underline'
            }}
            onMouseEnter={(e) => e.target.style.color = '#EF4444'}
            onMouseLeave={(e) => e.target.style.color = '#9CA3AF'}
          >
            Trocar de conta
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== DASHBOARD PRINCIPAL ==========
const Dashboard = ({ user, businessType, handleSignOut, setView }) => {
  const features = [
    {
      title: '👥 Clientes',
      description: 'Gerencie sua base de clientes',
      view: 'clients',
      color: '#3B82F6'
    },
    {
      title: '📅 Agendamentos',
      description: 'Em breve...',
      comingSoon: true,
      color: '#EC4899'
    },
    {
      title: '💰 Financeiro',
      description: 'Em breve...',
      comingSoon: true, 
      color: '#10B981'
    },
    {
      title: '📊 Relatórios',
      description: 'Em breve...',
      comingSoon: true,
      color: '#F59E0B'
    }
  ];

  return (
    <div style={styles.container}>
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', minHeight: '100vh' }}>
        
        {/* Cabeçalho */}
        <div style={{ textAlign: 'center', margin: '40px 0 60px 0' }}>
          <h1 style={{ 
            fontSize: '42px', 
            fontWeight: 'bold', 
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #FFFFFF, #D1D5DB)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}>
            Bem-vindo de volta!
          </h1>
          <p style={{ fontSize: '18px', color: '#9CA3AF' }}>
            <span style={{ textTransform: 'capitalize' }}>{businessType}</span> • {user.email}
          </p>
        </div>

        {/* Grid de funcionalidades */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => !feature.comingSoon && setView(feature.view)}
              disabled={feature.comingSoon}
              style={{
                ...styles.card,
                cursor: feature.comingSoon ? 'not-allowed' : 'pointer',
                textAlign: 'left',
                background: feature.comingSoon 
                  ? 'rgba(55, 65, 81, 0.5)' 
                  : `rgba(31, 41, 55, 0.7)`,
                border: feature.comingSoon 
                  ? '1px solid #6B7280' 
                  : `1px solid ${feature.color}40`,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (!feature.comingSoon) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.borderColor = feature.color;
                }
              }}
              onMouseLeave={(e) => {
                if (!feature.comingSoon) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.borderColor = `${feature.color}40`;
                }
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '12px' }}>{feature.title.split(' ')[0]}</div>
              <div style={{ 
                fontSize: '18px', 
                fontWeight: '600', 
                marginBottom: '8px',
                color: feature.comingSoon ? '#6B7280' : 'white'
              }}>
                {feature.title}
              </div>
              <div style={{ 
                fontSize: '14px', 
                color: feature.comingSoon ? '#6B7280' : '#9CA3AF' 
              }}>
                {feature.description}
              </div>
              {feature.comingSoon && (
                <div style={{
                  background: '#6B7280',
                  color: 'white',
                  fontSize: '12px',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  display: 'inline-block',
                  marginTop: '8px'
                }}>
                  Em breve
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Botão de logout */}
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={handleSignOut}
            style={{
              background: 'none',
              border: 'none',
              color: '#EF4444',
              cursor: 'pointer',
              fontSize: '16px',
              padding: '10px 20px'
            }}
            onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
            onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
          >
            Sair da plataforma
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== TELA DE CLIENTES ==========
const ClientsScreen = ({ userId, handleSignOut, setView }) => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  // Carregar clientes
  useEffect(() => {
    if (!userId) return;

    const clientCollectionPath = `artifacts/gestao-beleza/users/${userId}/clients`;
    const q = collection(db, clientCollectionPath);

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const clientsList = [];
      querySnapshot.forEach((doc) => {
        clientsList.push({ id: doc.id, ...doc.data() });
      });
      setClients(clientsList);
    });

    return () => unsubscribe();
  }, [userId]);

  // Adicionar cliente
  const handleAddClient = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Nome e telefone são obrigatórios!');
      return;
    }

    setLoading(true);
    try {
      const clientCollectionPath = `artifacts/gestao-beleza/users/${userId}/clients`;
      await addDoc(collection(db, clientCollectionPath), {
        ...formData,
        createdAt: new Date(),
      });
      setFormData({ name: '', email: '', phone: '' });
      alert('✅ Cliente adicionado com sucesso!');
    } catch (error) {
      console.error('Erro ao adicionar cliente:', error);
      alert('❌ Erro ao adicionar cliente. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', minHeight: '100vh' }}>
        
        {/* Cabeçalho */}
        <div style={{ textAlign: 'center', margin: '20px 0 40px 0' }}>
          <h1 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            marginBottom: '8px',
            background: 'linear-gradient(135deg, #FFFFFF, #D1D5DB)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}>
            Meus Clientes
          </h1>
          <p style={{ color: '#9CA3AF', fontSize: '16px' }}>Gerencie sua base de clientes</p>
        </div>

        {/* Formulário de adicionar cliente */}
        <div style={{ ...styles.card, marginBottom: '30px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: 'white' }}>
            Adicionar Cliente
          </h2>
          
          <form onSubmit={handleAddClient}>
            <input
              type="text"
              placeholder="Nome completo *"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={styles.input}
              required
            />
            <input
              type="email"
              placeholder="E-mail (opcional)"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={styles.input}
            />
            <input
              type="tel"
              placeholder="Telefone/WhatsApp *"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              style={styles.input}
              required
            />
            
            <button 
              type="submit" 
              disabled={loading}
              style={{
                ...styles.button.primary,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Adicionando...' : 'Adicionar Cliente'}
            </button>
          </form>
        </div>

        {/* Lista de clientes */}
        <div style={styles.card}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: 'white' }}>
            Lista de Clientes ({clients.length})
          </h2>
          
          {clients.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#9CA3AF' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
              <p style={{ fontSize: '16px' }}>Nenhum cliente cadastrado ainda.</p>
              <p style={{ fontSize: '14px', marginTop: '8px' }}>Adicione seu primeiro cliente acima!</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '12px' }}>
              {clients.map((client) => (
                <div key={client.id} style={{
                  background: 'rgba(55, 65, 81, 0.3)',
                  borderRadius: '12px',
                  padding: '20px',
                  border: '1px solid #4B5563'
                }}>
                  <div style={{ fontWeight: '600', fontSize: '16px', marginBottom: '8px', color: 'white' }}>
                    {client.name}
                  </div>
                  <div style={{ color: '#9CA3AF', fontSize: '14px' }}>
                    {client.phone && `📱 ${client.phone}`}
                    {client.email && client.phone && ' • '}
                    {client.email && `✉️ ${client.email}`}
                  </div>
                  {client.createdAt && (
                    <div style={{ color: '#6B7280', fontSize: '12px', marginTop: '8px' }}>
                      Cadastrado em {client.createdAt.toDate?.().toLocaleDateString('pt-BR') || 'Data não disponível'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navegação */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', padding: '0 20px' }}>
          <button 
            onClick={() => setView('dashboard')}
            style={{
              ...styles.button.secondary,
              maxWidth: '200px'
            }}
          >
            ← Voltar ao Início
          </button>
          
          <button 
            onClick={handleSignOut}
            style={{
              background: 'none',
              border: 'none',
              color: '#EF4444',
              cursor: 'pointer',
              padding: '12px 20px',
              fontSize: '14px'
            }}
          >
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
};

// ========== COMPONENTE PRINCIPAL APP ==========
const App = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [businessType, setBusinessType] = useState(null);
  const [view, setView] = useState('dashboard');

  // Observar estado de autenticação
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
      
      // Recuperar businessType se existir
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            setBusinessType(userDoc.data().businessType);
          }
        } catch (error) {
          console.error('Erro ao buscar businessType:', error);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Manipular autenticação
  const handleAuth = async (formData) => {
    setAuthLoading(true);
    setAuthError('');

    try {
      if (isRegistering) {
        if (formData.password !== formData.confirmPassword) {
          throw new Error('As senhas não coincidem');
        }
        if (formData.password.length < 6) {
          throw new Error('A senha deve ter pelo menos 6 caracteres');
        }
        await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      } else {
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Definir tipo de negócio
  const handleSetBusinessType = async (type) => {
    setBusinessType(type);
    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid), { businessType: type }, { merge: true });
      } catch (error) {
        console.error('Erro ao salvar businessType:', error);
      }
    }
  };

  // Logout
  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setBusinessType(null);
      setView('dashboard');
      setAuthError('');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  // Loading
  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Usuário não autenticado
  if (!user) {
    return (
      <AuthScreen
        isRegistering={isRegistering}
        setIsRegistering={setIsRegistering}
        handleAuth={handleAuth}
        loading={authLoading}
        error={authError}
      />
    );
  }

  // Negócio não selecionado
  if (!businessType) {
    return (
      <BusinessSelectionScreen
        setBusinessType={handleSetBusinessType}
        handleSignOut={handleSignOut}
      />
    );
  }

  // Navegação principal
  switch (view) {
    case 'clients':
      return (
        <ClientsScreen
          userId={user.uid}
          handleSignOut={handleSignOut}
          setView={setView}
        />
      );
    case 'dashboard':
    default:
      return (
        <Dashboard
          user={user}
          businessType={businessType}
          handleSignOut={handleSignOut}
          setView={setView}
        />
      );
  }
};

export default App;
