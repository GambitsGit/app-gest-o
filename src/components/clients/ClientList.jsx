import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const ClientList = ({ clients, loading }) => {
  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (clients.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">👥</div>
        <h3 className="text-xl font-bold text-gray-300 mb-2">Nenhum cliente cadastrado</h3>
        <p className="text-gray-500">Comece adicionando seu primeiro cliente!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {clients.map((client) => (
        <div
          key={client.id}
          className="bg-gray-700/30 backdrop-blur-lg rounded-xl p-4 border border-gray-600/50 
                   hover:border-purple-500/50 transition-all duration-200 group"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h4 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                {client.name}
              </h4>
              <div className="flex flex-wrap gap-4 mt-2">
                {client.phone && (
                  <span className="flex items-center text-sm text-gray-400">
                    📱 {client.phone}
                  </span>
                )}
                {client.email && (
                  <span className="flex items-center text-sm text-gray-400">
                    ✉️ {client.email}
                  </span>
                )}
              </div>
              {client.createdAt && (
                <span className="text-xs text-gray-500 mt-2 block">
                  Cadastrado em {format(client.createdAt.toDate(), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClientList;