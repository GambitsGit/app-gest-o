import Button from '../common/Button';

const BusinessSelectionScreen = ({ setBusinessType, handleSignOut }) => {
  const businessOptions = [
    {
      id: 'barbearia',
      title: 'Barbearia',
      description: 'Corte masculino, barba e cuidados',
      icon: '✂️',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'salao',
      title: 'Salão de Beleza',
      description: 'Cabelo, maquiagem e tratamentos',
      icon: '💇‍♀️',
      color: 'from-pink-500 to-purple-500'
    },
    {
      id: 'estetica',
      title: 'Clínica de Estética',
      description: 'Procedimentos avançados e terapias',
      icon: '✨',
      color: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4">
            Escolha Seu Negócio
          </h1>
          <p className="text-xl text-gray-300">Selecione o tipo de estabelecimento que melhor representa você</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {businessOptions.map((business) => (
            <div
              key={business.id}
              className="bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700/50 p-6 
                       hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 
                       cursor-pointer group"
              onClick={() => setBusinessType(business.id)}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${business.color} 
                             flex items-center justify-center text-2xl mb-4 group-hover:scale-110 
                             transition-transform duration-200`}>
                {business.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{business.title}</h3>
              <p className="text-gray-400 text-sm">{business.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleSignOut}
            className="text-gray-400 hover:text-red-400 transition-colors duration-200 
                     underline underline-offset-4"
          >
            Trocar de conta
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessSelectionScreen;