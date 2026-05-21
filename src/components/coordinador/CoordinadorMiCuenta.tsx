import React, { useState } from 'react';
import { User, Mail, Shield, Bell, Check, Save } from 'lucide-react';

interface CoordinadorMiCuentaProps {
  onShowToast: (msg: string) => void;
}

export default function CoordinadorMiCuenta({ onShowToast }: CoordinadorMiCuentaProps) {
  // Datos personales de la coordinadora Ana María López Ruiz
  const [nombre, setNombre] = useState('Ana María López Ruiz');
  const [email, setEmail] = useState('ana.lopez@sena.edu.co');
  const [cargo, setCargo] = useState('Coordinadora de Formación y Calidad Académica');
  const [telefono, setTelefono] = useState('+57 322 987 6543');
  const [sede, setSede] = useState('CGDSS - Yamboro (Pitalito, Huila)');

  // Configuración de notificaciones
  const [notifResumenDiario, setNotifResumenDiario] = useState(true);
  const [notifRetrasoDosDias, setNotifRetrasoDosDias] = useState(true);
  const [notifEstadisticas, setNotifEstadisticas] = useState(false);
  const [notifCorreoNuevoInforme, setNotifCorreoNuevoInforme] = useState(true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast("Perfil de Coordinación guardado exitosamente");
  };

  const handleSaveNotifications = () => {
    onShowToast("Preferencias de notificaciones actualizadas");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Encabezado */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1 flex items-center gap-2">
          <User className="text-[#39A900]" />
          Mi Cuenta de Coordinador
        </h2>
        <p className="text-sm text-gray-500">
          Gestione sus datos de perfil institucional y configure los canales de alertas académicas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Foto / Info Principal */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 text-center space-y-3">
            
            {/* Iniciales Grandes con Círculo */}
            <div className="w-20 h-20 bg-[#39A900] text-white font-extrabold text-2xl rounded-full flex items-center justify-center mx-auto shadow-md border-2 border-white">
              AL
            </div>
            
            <div>
              <h3 className="text-sm font-bold text-gray-800">{nombre}</h3>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-0.5">{cargo}</p>
            </div>
            
            <div className="bg-gray-50 border border-gray-100 rounded-lg p-2.5 text-[10px] text-gray-500 text-left space-y-1">
              <div className="flex justify-between">
                <span>Rol:</span>
                <span className="text-gray-800 font-bold">Coordinador</span>
              </div>
              <div className="flex justify-between">
                <span>Permisos:</span>
                <span className="text-[#39A900] font-bold">Administrador</span>
              </div>
            </div>

          </div>
        </div>

        {/* Columna Derecha: Formularios (md:col-span-2) */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Formulario Perfil */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2 flex items-center gap-1.5">
              <Shield size={14} className="text-[#39A900]" />
              Información del Funcionario
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1">Correo Institucional</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1">Cargo Académico</label>
                  <input
                    type="text"
                    value={cargo}
                    onChange={(e) => setCargo(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1">Teléfono Móvil</label>
                  <input
                    type="text"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1">Sede / Centro de Formación</label>
                <input
                  type="text"
                  value={sede}
                  disabled
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg h-10 px-3 text-xs text-gray-500 cursor-not-allowed outline-none"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-[#39A900] hover:bg-[#2D8600] text-white font-bold h-9 px-4 rounded-lg flex items-center gap-1.5 transition-colors text-xs shadow-md"
                >
                  <Save size={14} />
                  Guardar Perfil
                </button>
              </div>
            </form>
          </div>

          {/* Configuración de Notificaciones (Toggles Funcionales) */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2 flex items-center gap-1.5">
              <Bell size={14} className="text-[#39A900]" />
              Preferencias de Alertas y Toggles
            </h3>

            <div className="space-y-4">
              
              {/* Toggle 1: Resumen Diario */}
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-gray-800">Resumen diario de entregas</p>
                  <p className="text-[10px] text-gray-500">Reciba una alerta consolidada cada tarde con los nuevos informes subidos.</p>
                </div>
                <button
                  onClick={() => setNotifResumenDiario(!notifResumenDiario)}
                  className={`w-10 h-6 rounded-full transition-colors relative flex items-center ${
                    notifResumenDiario ? 'bg-[#39A900]' : 'bg-gray-300'
                  }`}
                  aria-label="Toggle resumen diario"
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full absolute transition-transform shadow-sm ${
                      notifResumenDiario ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle 2: Alertas de más de 2 días */}
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-gray-800">Alertas de retraso crítico</p>
                  <p className="text-[10px] text-gray-500">Notificar en naranja si un informe tiene más de 2 días hábiles sin revisión.</p>
                </div>
                <button
                  onClick={() => setNotifRetrasoDosDias(!notifRetrasoDosDias)}
                  className={`w-10 h-6 rounded-full transition-colors relative flex items-center ${
                    notifRetrasoDosDias ? 'bg-[#39A900]' : 'bg-gray-300'
                  }`}
                  aria-label="Toggle alerta retraso"
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full absolute transition-transform shadow-sm ${
                      notifRetrasoDosDias ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle 3: Estadísticas Mensuales */}
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-gray-800">Reporte semanal de cumplimiento</p>
                  <p className="text-[10px] text-gray-500">Enviar estadísticas acumuladas de la tasa de revisión del centro por correo.</p>
                </div>
                <button
                  onClick={() => setNotifEstadisticas(!notifEstadisticas)}
                  className={`w-10 h-6 rounded-full transition-colors relative flex items-center ${
                    notifEstadisticas ? 'bg-[#39A900]' : 'bg-gray-300'
                  }`}
                  aria-label="Toggle estadísticas semanales"
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full absolute transition-transform shadow-sm ${
                      notifEstadisticas ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle 4: Alertas por cada nuevo informe */}
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-gray-800">Notificación instantánea por informe</p>
                  <p className="text-[10px] text-gray-500">Reciba un Toast y notificación push inmediatamente un instructor envíe soporte.</p>
                </div>
                <button
                  onClick={() => setNotifCorreoNuevoInforme(!notifCorreoNuevoInforme)}
                  className={`w-10 h-6 rounded-full transition-colors relative flex items-center ${
                    notifCorreoNuevoInforme ? 'bg-[#39A900]' : 'bg-gray-300'
                  }`}
                  aria-label="Toggle alertas instantáneas"
                >
                  <div
                    className={`w-4 h-4 bg-white rounded-full absolute transition-transform shadow-sm ${
                      notifCorreoNuevoInforme ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSaveNotifications}
                  className="bg-[#39A900]/10 border border-[#39A900]/40 text-[#39A900] font-bold h-9 px-4 rounded-lg flex items-center gap-1.5 hover:bg-[#39A900]/20 transition-colors text-xs shadow-sm"
                >
                  <Check size={14} className="text-[#39A900]" />
                  Aplicar Configuración
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
