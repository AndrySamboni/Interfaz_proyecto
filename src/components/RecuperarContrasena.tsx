import React, { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle, ShieldAlert } from 'lucide-react';

interface RecuperarContrasenaProps {
  onNavigateToLogin: () => void;
  onShowToast: (msg: string) => void;
}

export default function RecuperarContrasena({
  onNavigateToLogin,
  onShowToast,
}: RecuperarContrasenaProps) {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const lowerEmail = email.toLowerCase().trim();

    if (!lowerEmail) {
      setErrorMsg('Por favor ingrese su correo electrónico institucional.');
      return;
    }

    if (!lowerEmail.endsWith('@sena.edu.co')) {
      setErrorMsg('Debe ser un correo institucional válido con dominio @sena.edu.co.');
      return;
    }

    // Simular el envío del token de restauración
    setIsSent(true);
    onShowToast("Enlace de restauración enviado al correo institucional");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
        
        {/* Flecha de Regresar */}
        <button
          onClick={onNavigateToLogin}
          className="text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-1.5 text-xs font-semibold border-0 bg-transparent p-0"
        >
          <ArrowLeft size={14} />
          Volver al Inicio
        </button>

        {isSent ? (
          // Estado de Envío Exitoso
          <div className="text-center space-y-4 py-4 animate-fadeIn">
            <div className="w-14 h-14 bg-[#39A900]/10 text-[#39A900] rounded-full flex items-center justify-center mx-auto border border-[#39A900]/20 shadow-sm">
              <CheckCircle size={28} />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-base font-bold text-gray-800">¡Enlace Enviado!</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Hemos enviado un correo a <strong className="text-gray-700">{email}</strong> con las instrucciones detalladas para restaurar su contraseña de acceso.
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={onNavigateToLogin}
                className="w-full bg-[#39A900] hover:bg-[#2D8600] text-white font-bold h-10 rounded-lg text-xs transition-colors shadow-md"
              >
                Volver a Iniciar Sesión
              </button>
            </div>
          </div>
        ) : (
          // Formulario de Recuperación
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-gray-800">¿Olvidó su contraseña?</h2>
              <p className="text-xs text-gray-500">
                Ingrese su correo electrónico del SENA y le enviaremos un enlace de recuperación seguro.
              </p>
            </div>

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2 text-xs text-red-600">
                <ShieldAlert size={14} className="flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wide">Correo Electrónico Institucional</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-gray-400" size={15} />
                  <input
                    type="email"
                    placeholder="ejemplo@sena.edu.co"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg h-11 pl-10 pr-4 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#39A900] hover:bg-[#2D8600] text-white font-bold h-11 rounded-lg text-xs transition-colors shadow-md mt-2"
              >
                Enviar Enlace de Recuperación
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
