import { useState } from 'react';
import Button from '../common/Button';

const AuthForm = ({ 
  isRegistering, 
  onSubmit, 
  loading, 
  error 
}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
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
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) return false;
    if (isRegistering && formData.password !== formData.confirmPassword) return false;
    return true;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Seu melhor e-mail"
            className="w-full p-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white 
                     placeholder-gray-400 focus:outline-none focus:border-purple-500 
                     transition-colors duration-200"
            required
          />
        </div>

        <div>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Sua senha secreta"
            className="w-full p-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white 
                     placeholder-gray-400 focus:outline-none focus:border-purple-500 
                     transition-colors duration-200"
            required
            minLength={6}
          />
        </div>

        {isRegistering && (
          <div>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirme sua senha"
              className="w-full p-4 bg-gray-700/50 border border-gray-600 rounded-xl text-white 
                       placeholder-gray-400 focus:outline-none focus:border-purple-500 
                       transition-colors duration-200"
              required
              minLength={6}
            />
          </div>
        )}
      </div>

      <Button 
        type="submit" 
        loading={loading} 
        disabled={!validateForm()}
      >
        {isRegistering ? 'Criar Minha Conta' : 'Entrar na Plataforma'}
      </Button>
    </form>
  );
};

export default AuthForm;