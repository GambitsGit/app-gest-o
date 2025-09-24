import Button from '../common/Button';

const Dashboard = ({ user, businessType, handleSignOut, setView }) => {
  const businessIcons = {
    barbearia: '💈',
    salao: '💇‍♀️',
    estetica: '✨'
  };

  const features = [
    {
      title: '👥 Clientes',
      description: 'Gerencie sua base de clientes',
      view: 'clients',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: '📅 Agendamentos',
      description: 'Em breve...',
      comingSoon: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '💰 Financeiro',
      description: 'Em breve...',
      comingSoon: true,
      color: 'from-green-500 to-teal-500'
    },
    {
      title: '📊 Relatórios',
      description: 'Em breve...',
      comingSoon: true,
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl mx-auto mb-6 
                        flex items-center justify-center text-4xl shadow-2xl">
            {businessIcons[businessType] || '💼'}
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
            Bem-vindo de volta!
          </h1>
          <p className="text-xl text-gray-300 capitalize">
            {businessType} • {user.email}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700/50 p-6 
                       hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105
                       ${feature.comingSoon ? 'opacity-50' : 'cursor-pointer'}`}
              onClick={!feature.comingSoon ? () => setView(feature.view) : undefined}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} 
                             flex items-center justify-center text-xl mb-4`}>
                {feature.title.split(' ')[0]}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {feature.description}
              </p>
              {feature.comingSoon && (
                <span className="inline-block bg-gray-700 text-gray-400 text-xs px-2 py-1 rounded-full">
                  Em breve
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Logout */}
        <div className="text-center">
          <button
            onClick={handleSignOut}
            className="text-gray-400 hover:text-red-400 transition-colors duration-200 
                     underline underline-offset-4"
          >
            Sair da plataforma
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;