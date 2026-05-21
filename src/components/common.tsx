import React, { useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

// -------------------------------------------------------------
// Componente: StatusBadge
// -------------------------------------------------------------
interface StatusBadgeProps {
  estado: string;
}

export function StatusBadge({ estado }: StatusBadgeProps) {
  const config: Record<string, string> = {
    "Aprobado": "bg-[#39A900]/20 text-[#39A900] border border-[#39A900]/30",
    "Pendiente de Entrega": "bg-yellow-900/50 text-yellow-300 border border-yellow-700/50",
    "En Revision": "bg-blue-900/50 text-blue-300 border border-blue-700/50",
    "Requiere Correcciones": "bg-orange-900/50 text-orange-300 border border-orange-700/50",
    "Activo": "bg-[#39A900] text-white",
    "Inactivo": "bg-gray-700 text-gray-300",
  };

  const styleClass = config[estado] || "bg-gray-800 text-gray-400 border border-gray-700";

  return (
    <span className={`${styleClass} px-2 py-0.5 rounded-full text-xs font-medium inline-block`}>
      {estado}
    </span>
  );
}

// -------------------------------------------------------------
// Componente: ProgressBar
// -------------------------------------------------------------
interface ProgressBarProps {
  valor: number;
  color?: string;
}

export function ProgressBar({ valor, color }: ProgressBarProps) {
  const bgClass = color || "bg-[#39A900]";
  
  return (
    <div className="bg-gray-700 rounded-full h-1.5 w-full">
      <div 
        style={{ width: `${Math.min(100, Math.max(0, valor))}%` }} 
        className={`${bgClass} h-1.5 rounded-full transition-all duration-500`}
      ></div>
    </div>
  );
}

// -------------------------------------------------------------
// Componente: Modal
// -------------------------------------------------------------
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 w-full max-w-md shadow-2xl relative">
        <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-700 rounded"
            aria-label="Cerrar modal"
          >
            <X size={16} />
          </button>
        </div>
        <div>
          {children}
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// Componente: Toast
// -------------------------------------------------------------
interface ToastProps {
  mensaje: string;
  tipo?: 'success' | 'warning' | 'error';
  onClose: () => void;
}

export function Toast({ mensaje, tipo = 'success', onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
      <div className="bg-gray-800 border border-[#39A900]/50 rounded-xl shadow-2xl p-4 flex items-center gap-3 min-w-[280px]">
        <div className="bg-[#39A900]/10 rounded-lg p-1.5 flex-shrink-0">
          <CheckCircle size={16} className="text-[#39A900]" />
        </div>
        <span className="text-sm text-white font-medium">{mensaje}</span>
        <button 
          onClick={onClose} 
          className="ml-auto text-gray-400 hover:text-white transition-colors p-0.5"
          aria-label="Cerrar notificación"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
