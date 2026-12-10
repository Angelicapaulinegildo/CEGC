import useUIStore from '../store/uiStore';

const Modal = () => {
  const { isOpen, title, message, type, closeModal } = useUIStore();

  if (!isOpen) return null;

  // Icon at Kulay base sa type (success, error, info)
  const getIcon = () => {
    if (type === 'success') return <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✓</div>;
    if (type === 'error') return <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✕</div>;
    return <div className="w-16 h-16 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">ℹ</div>;
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-[100] px-4" 
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }} // Transparent background
    >
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm text-center">
        {getIcon()}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        <button 
          onClick={closeModal} 
          className={`w-full py-3 rounded-lg font-bold text-white transition ${
            type === 'error' ? 'bg-red-500 hover:bg-red-600' : 
            type === 'success' ? 'bg-green-500 hover:bg-green-600' : 
            'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default Modal;