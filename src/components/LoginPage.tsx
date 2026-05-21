import React, { useState } from 'react';
import { Layers, Mail, Lock, Eye, EyeOff, ShieldAlert, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (email: string, role: 'instructor' | 'coordinador') => void;
  onNavigateToForgotPassword: () => void;
  onShowToast: (msg: string) => void;
}

export default function LoginPage({
  onLoginSuccess,
  onNavigateToForgotPassword,
  onShowToast,
}: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Por favor diligencie todos los campos obligatorios.');
      return;
    }

    const lowerEmail = email.toLowerCase().trim();

    // Simular autenticación basada en correo
    if (lowerEmail === 'ana.lopez@sena.edu.co') {
      onShowToast("¡Bienvenida Coordinadora Ana María!");
      onLoginSuccess(lowerEmail, 'coordinador');
    } else if (lowerEmail === 'maria.lopez@sena.edu.co' || lowerEmail.endsWith('@sena.edu.co')) {
      onShowToast("¡Bienvenido Instructor!");
      onLoginSuccess(lowerEmail, 'instructor');
    } else {
      setErrorMsg('Credenciales no válidas. Pruebe con los accesos rápidos de demostración.');
    }
  };

  // Accesos rápidos de prueba
  const handleQuickAccess = (demoEmail: string, role: 'instructor' | 'coordinador') => {
    setEmail(demoEmail);
    setPassword('sena12345');
    setErrorMsg('');
    onShowToast(`Cargando credenciales de ${role === 'coordinador' ? 'Coordinadora' : 'Instructor'}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        
        {/* Columna Izquierda: Identidad SENA (Verde) */}
        <div className="bg-[#39A900] p-8 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Patrón de fondo sutil */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2D8600] to-[#39A900] opacity-95" />
          
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/20 p-2 rounded-xl">
                <Layers size={24} className="text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-wider">STIMI</span>
            </div>
            
            <div className="space-y-3 pt-6">
              <h1 className="text-3xl font-extrabold leading-tight">
                Sistema de Trazabilidad de Informes
              </h1>
              <p className="text-sm text-white/90 leading-relaxed max-w-sm">
                Plataforma oficial del Centro de Gestión y Desarrollo Sostenible Surcolombiano para instructores contratistas del SENA.
              </p>
            </div>
          </div>

          {/* Accesos rápidos interactivos para pruebas */}
          <div className="relative z-10 pt-8 mt-auto space-y-3 border-t border-white/20">
            <p className="text-[10px] uppercase font-bold tracking-wider text-white/80">
              Accesos Rápidos de Prueba
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickAccess('maria.lopez@sena.edu.co', 'instructor')}
                className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-2.5 text-left text-xs transition-all group"
              >
                <span className="block font-bold text-white">Ver Instructor</span>
                <span className="text-[10px] text-white/80">maria.lopez@sena...</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickAccess('ana.lopez@sena.edu.co', 'coordinador')}
                className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg p-2.5 text-left text-xs transition-all group"
              >
                <span className="block font-bold text-[#FFD100]">Ver Coordinadora</span>
                <span className="text-[10px] text-white/80">ana.lopez@sena...</span>
              </button>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Formulario de Login */}
        <div className="p-8 md:p-10 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Inicio de Sesión</h2>
            <p className="text-xs text-gray-500 mt-1">Ingrese sus credenciales de correo institucional @sena.edu.co</p>
          </div>

          {errorMsg && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2 text-xs text-red-600">
              <ShieldAlert size={14} className="flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Campo Correo */}
            <div className="space-y-1.5">
              <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wide">Correo Electrónico</label>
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

            {/* Campo Contraseña */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wide">Contraseña</label>
                <button
                  type="button"
                  onClick={onNavigateToForgotPassword}
                  className="text-[10px] text-[#39A900] hover:text-[#2D8600] font-bold transition-colors"
                >
                  ¿Olvidó su contraseña?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={15} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg h-11 pl-10 pr-10 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition-colors border-0 bg-transparent p-0"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Botón Ingresar */}
            <button
              type="submit"
              className="w-full bg-[#39A900] hover:bg-[#2D8600] text-white font-bold h-11 rounded-lg flex items-center justify-center gap-1.5 transition-colors text-xs shadow-md mt-2"
            >
              Ingresar al Sistema
              <ArrowRight size={14} />
            </button>

          </form>

          {/* Pie del Formulario */}
          <div className="text-center pt-2">
            <span className="text-[10px] text-gray-400">
              © 2025 Servicio Nacional de Aprendizaje - SENA
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
