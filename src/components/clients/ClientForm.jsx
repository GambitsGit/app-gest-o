import { useState } from 'react';
import Button from '../common/Button';

const ClientForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: '', email: '', phone: '' }); // Reset form
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nome completo do cliente"
            className="w-full p-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white 
                     placeholder-gray-400 focus:outline-none focus:border-purple-500 
                     transition-colors duration-200"
            required
          />
        </div>
        
        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="E-mail (opcional)"
            className="w-full p-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white 
                     placeholder-gray-400 focus:outline-none focus:border-purple-500 
                     transition-colors duration-200"
          />
        </div>
        
        <div>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Telefone/WhatsApp"
            className="w-full p-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white 
                     placeholder-gray-400 focus:outline-none focus:border-purple-500 
                     transition-colors duration-200"
            required
          />
        </div>
      </div>

      <Button type="submit" loading={loading} variant="success">
        Adicionar Cliente
      </Button>
    </form>
  );
};

export default ClientForm;