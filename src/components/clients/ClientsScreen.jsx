import React, { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';

// ========== ESTILOS ==========
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #111827 0%, #1F2937 50%, #111827 100%)',
    color: 'white',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '20px'
  },
  card: {
    background: 'rgba(31, 41, 55, 0.7)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '30px',
    marginBottom: '20px'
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
      width: '100%'
    },
    secondary: {
      background: '#374151',
      color: 'white',
      border: 'none',
      padding: '16px 24px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      width: '100%'
    }
  }
};

// ========== TELA DE CLIENTES ==========
const ClientsScreen = ({ userId, handleSignOut, setView }) => {
  const [clients, setClients] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [message, setMessage] = useState({ text: '', type: '' });

  // Carregar clientes
  useEffect(() => {
    if (!userId) return;

    console.log('🔄 Iniciando escuta de clientes para userId:', userId);

    const clientCollectionPath = `artifacts/gestao-beleza/users/${userId}/clients`;
    const q = collection(db, clientCollectionPath);

    const unsubscribe = onSnapshot(q, 
      (querySnapshot) => {
        const clientsList = [];
        querySnapshot.forEach((doc) => {
          clientsList.push({ 
            id: doc.id, 
            ...doc.data(),
            // Garante que a data seja convertida corretamente
            createdAt: doc.data().createdAt ? doc.data().createdAt.toDate() : new Date()
          });
        });
        console.log('✅ Clientes carregados:', clientsList.length);
        setClients(clientsList);
      },
      (error) => {
        console.error('❌ Erro ao carregar clientes:', error);
        setMessage({ text: 'Erro ao carregar clientes', type: 'error' });
      }
    );

    return unsubscribe;
  }, [userId]);

  // Adicionar cliente - VERSÃO SIMPLIFICADA E FUNCIONAL
  const handleAddClient = async (e) => {
    e.preventDefault();
    
    // Validação básica
    if (!formData.name.trim() || !formData.phone.trim()) {
      setMessage({ text: 'Nome e telefone são obrigatórios!', type: 'error' });
      return;
    }

    console.log('🔄 Iniciando cadastro do cliente...');
    setIsLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const clientCollectionPath = `artifacts/gestao-beleza/users/${userId}/clients`;
      
      const clientData = {
        name: formData.name.trim(),
        email: formData.email.trim() || '',
        phone: formData.phone.trim(),
        createdAt: new Date() // Usa Date normal, o Firebase converte automaticamente
      };

      console.log('📤 Enviando dados para Firebase:', clientData);
      
      // ADICIONA TIMEOUT PARA EVITAR TRAVAMENTO
      const addClientPromise = addDoc(collection(db, clientCollectionPath), clientData);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout: Operação demorou muito')), 10000)
      );

      const docRef = await Promise.race([addClientPromise, timeoutPromise]);
      
      console.log('✅ Cliente cadastrado com ID:', docRef.id);
      
      // LIMPA O FORMULÁRIO
      setFormData({ name: '', email: '', phone: '' });
      setMessage({ 
        text: '✅ Cliente adicionado com sucesso!', 
        type: 'success' 
      });

      // Remove a mensagem após 3 segundos
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);

    } catch (error) {
      console.error('❌ Erro no cadastro:', error);
      setMessage({ 
        text: `❌ Erro: ${error.message}`, 
        type: 'error' 
      });
    } finally {
      // GARANTE que o loading seja resetado
      console.log('🔚 Finalizando operação, resetando loading');
      setIsLoading(false);
    }
  };

  // Função para formatar data
  const formatDate = (date) => {
    if (!date) return 'Data não disponível';
    try {
      return new Date(date).toLocaleDateString('pt-BR');
    } catch {
      return 'Data inválida';
    }
  };

  return (
    <div style={styles.container}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        {/* Cabeçalho */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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

        {/* Formulário */}
        <div style={styles.card}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px', color: 'white' }}>
            Adicionar Cliente
          </h2>
          
          {/* Mensagens */}
          {message.text && (
            <div style={{ 
              background: message.type === 'success' 
                ? 'rgba(34, 197, 94, 0.2)' 
                : 'rgba(239, 68, 68, 0.2)',
              border: message.type === 'success' 
                ? '1px solid #22C55E' 
                : '1px solid #EF4444',
              color: message.type === 'success' ? '#86EFAC' : '#FCA5A5',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '20px',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              {message.text}
            </div>
          )}
          
          <form onSubmit={handleAddClient}>
            <input
              type="text"
              placeholder="Nome completo *"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={styles.input}
              required
              disabled={isLoading}
            />
            <input
              type="email"
              placeholder="E-mail (opcional)"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={styles.input}
              disabled={isLoading}
            />
            <input
              type="tel"
              placeholder="Telefone/WhatsApp *"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              style={styles.input}
              required
              disabled={isLoading}
            />
            
            <button 
              type="submit" 
              disabled={isLoading}
              style={{
                ...styles.button.primary,
                opacity: isLoading ? 0.6 : 1,
                cursor: isLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {isLoading ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ 
                    width: '20px', 
                    height: '20px', 
                    border: '2px solid transparent',
                    borderTop: '2px solid white',
                    borderRadius: '50%', 
                    animation: 'spin 1s linear infinite',
                    marginRight: '10px'
                  }}></div>
                  Adicionando...
                </div>
              ) : (
                'Adicionar Cliente'
              )}
            </button>
          </form>
        </div>

        {/* Lista de Clientes */}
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
                  <div style={{ color: '#6B7280', fontSize: '12px', marginTop: '8px' }}>
                    Cadastrado em {formatDate(client.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Navegação */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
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

        {/* Estilos CSS */}
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default ClientsScreen;