import AuthForm from './AuthForm';

const AuthScreen = ({ 
  isRegistering, 
  setIsRegistering, 
  handleAuth, 
  loading, 
  error 
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-blue-500 rounded-2xl mx-auto mb-4 
                        flex items-center justify-center shadow-2xl">
            <span className="text-2xl font-bold text-white">GB</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Gestão Beleza
          </h1>
          <p className="text-gray-400 mt-2">Sua beleza, nossa expertise</p>
        </div>

        {/* Card */}
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-700/50 p-8">
          <h2 className="text-2xl font-bold text-center mb-2 text-white">
            {isRegistering ? 'Junte-se a nós!' : 'Bem-vindo de volta!'}
          </h2>
          <p className="text-center text-gray-400 mb-8">
            {isRegistering ? 'Crie sua conta e comece a gerir' : 'Entre para continuar sua jornada'}
          </p>

          <AuthForm
            isRegistering={isRegistering}
            onSubmit={handleAuth}
            loading={loading}
            error={error}
          />

          <div className="mt-8 text-center">
            <p className="text-gray-400">
              {isRegistering ? 'Já tem uma conta?' : 'Novo por aqui?'}
              <button
                onClick={() => setIsRegistering(!isRegistering)}
                className="ml-2 text-purple-400 hover:text-purple-300 font-semibold 
                         transition-colors duration-200 hover:underline"
              >
                {isRegistering ? 'Fazer Login' : 'Criar Conta'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;