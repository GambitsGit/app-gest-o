// Adicione a importação do LoadingSpinner no topo do arquivo
import LoadingSpinner from './LoadingSpinner';

const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  disabled = false, 
  loading = false,
  className = '' 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600',
    secondary: 'bg-gray-600 hover:bg-gray-700',
    danger: 'bg-red-600 hover:bg-red-700',
    success: 'bg-green-600 hover:bg-green-700'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        w-full font-bold py-4 px-6 rounded-xl shadow-lg 
        transition-all duration-200 transform hover:scale-105 
        focus:outline-none focus:ring-4 focus:ring-opacity-50
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        ${variants[variant]} ${className}
      `}
    >
      {loading ? <LoadingSpinner size="small" /> : children}
    </button>
  );
};

export default Button;