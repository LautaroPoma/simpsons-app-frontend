interface Props {
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
  }
  
  export const ModalConfirm = ({ open, title, message, onConfirm, onCancel }: Props) => {
    if (!open) return null;
  
    return (
      <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
  
        <div className="bg-white rounded-lg p-6 shadow-lg w-80 text-center">
  
          <h2 className="text-xl font-bold mb-4">{title}</h2>
  
          <p className="text-gray-700 mb-6">{message}</p>
  
          <div className="flex justify-between gap-4">
            <button
              onClick={onCancel}
              className="flex-1 bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancelar
            </button>
  
            <button
              onClick={onConfirm}
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Confirmar
            </button>
          </div>
  
        </div>
  
      </div>
    );
  };
  