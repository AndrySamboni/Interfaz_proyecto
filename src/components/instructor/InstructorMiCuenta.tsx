import React, { useState } from 'react';
import { User, Shield, Info, Edit, Save, Lock, Mail, Phone, MapPin, Eye } from 'lucide-react';
import { Instructor } from '../../types';

interface InstructorMiCuentaProps {
  instructor: Instructor;
  onUpdateInstructor: (updated: Instructor) => void;
  onShowToast: (msg: string) => void;
}

export default function InstructorMiCuenta({
  instructor,
  onUpdateInstructor,
  onShowToast,
}: InstructorMiCuentaProps) {
  const [isEditing, setIsEditing] = useState(false);

  // Campos del formulario
  const [nombre, setNombre] = useState(instructor.nombre);
  const [email, setEmail] = useState(instructor.email);
  const [telefono, setTelefono] = useState(instructor.telefono);
  const [direccion, setDireccion] = useState('Calle 4 No 8-45, Pitalito Huila');

  // Configuración de toggles ficticios de seguridad
  const [notifEmail, setNotifEmail] = useState(true);
  const [actividadLog, setActividadLog] = useState(false);

  const handleEditToggle = () => {
    if (isEditing) {
      // Guardar cambios
      const updated: Instructor = {
        ...instructor,
        nombre,
        email,
        telefono,
      };
      onUpdateInstructor(updated);
      setIsEditing(false);
      onShowToast('Información de perfil actualizada con éxito');
    } else {
      setIsEditing(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Mi Cuenta</h2>
          <p className="text-sm text-gray-500">Administra tu información personal y configuraciones de seguridad</p>
        </div>
        <button 
          onClick={handleEditToggle}
          className={`h-9 px-4 rounded-lg font-bold flex items-center gap-1.5 transition-colors text-xs shadow-sm ${
            isEditing 
              ? 'bg-[#39A900] hover:bg-[#2D8600] text-white'
              : 'border border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900 bg-white hover:bg-gray-50'
          }`}
        >
          {isEditing ? (
            <>
              <Save size={14} />
              Guardar Cambios
            </>
          ) : (
            <>
              <Edit size={14} />
              Editar Perfil
            </>
          )}
        </button>
      </div>

      {/* Sección 1: Información Personal */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
        <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
          <User size={16} className="text-[#39A900]" />
          Información Personal
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-bold">Nombre Completo</label>
            <input 
              type="text" 
              value={nombre} 
              disabled={!isEditing}
              onChange={(e) => setNombre(e.target.value)}
              className={`rounded-lg h-10 px-3 text-sm focus:outline-none transition-all shadow-sm ${
                isEditing
                  ? 'bg-white border border-gray-300 text-gray-800 focus:ring-2 focus:ring-[#39A900]/40'
                  : 'bg-gray-50 border border-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-bold">Cédula (Solo Lectura)</label>
            <input 
              type="text" 
              value={instructor.cedula} 
              disabled 
              className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm font-medium shadow-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-bold">Correo Electrónico</label>
            <input 
              type="email" 
              value={email} 
              disabled={!isEditing}
              onChange={(e) => setEmail(e.target.value)}
              className={`rounded-lg h-10 px-3 text-sm focus:outline-none transition-all shadow-sm ${
                isEditing
                  ? 'bg-white border border-gray-300 text-gray-800 focus:ring-2 focus:ring-[#39A900]/40'
                  : 'bg-gray-50 border border-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500 font-bold">Teléfono Celular</label>
            <input 
              type="text" 
              value={telefono} 
              disabled={!isEditing}
              onChange={(e) => setTelefono(e.target.value)}
              className={`rounded-lg h-10 px-3 text-sm focus:outline-none transition-all shadow-sm ${
                isEditing
                  ? 'bg-white border border-gray-300 text-gray-800 focus:ring-2 focus:ring-[#39A900]/40'
                  : 'bg-gray-50 border border-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1 sm:col-span-2">
            <label className="text-xs text-gray-500 font-bold">Dirección de Residencia</label>
            <input 
              type="text" 
              value={direccion} 
              disabled={!isEditing}
              onChange={(e) => setDireccion(e.target.value)}
              className={`rounded-lg h-10 px-3 text-sm focus:outline-none transition-all shadow-sm ${
                isEditing
                  ? 'bg-white border border-gray-300 text-gray-800 focus:ring-2 focus:ring-[#39A900]/40'
                  : 'bg-gray-50 border border-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            />
          </div>
        </div>

        {/* Estado del contrato */}
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-500 font-bold uppercase">Estado del Contrato:</span>
          <span className="bg-[#39A900] text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase shadow-sm">
            {instructor.estado}
          </span>
        </div>

      </div>

      {/* Sección 2: Información Bancaria */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
        <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
          Información Bancaria
        </h3>

        <div className="grid grid-cols-3 gap-4 text-xs bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div>
            <span className="text-gray-500 font-bold block uppercase">Banco</span>
            <span className="text-gray-800 font-bold mt-1 block">{instructor.banco || "Davivienda"}</span>
          </div>
          <div>
            <span className="text-gray-500 font-bold block uppercase">Tipo Cuenta</span>
            <span className="text-gray-800 font-bold mt-1 block">{instructor.tipoCuenta || "Ahorros"}</span>
          </div>
          <div>
            <span className="text-gray-500 font-bold block uppercase">Nro. de Cuenta</span>
            <span className="text-gray-800 font-mono font-bold mt-1 block">{instructor.numeroCuenta || "****5678"}</span>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 mt-3 font-bold">
          * Por motivos de seguridad y confidencialidad, el sistema encripta tu cuenta y solo expone los últimos 4 dígitos.
        </p>
      </div>

      {/* Sección 3: Seguridad y Privacidad */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
        <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
          <Shield size={16} className="text-[#39A900]" />
          Seguridad y Privacidad
        </h3>

        <div className="space-y-1">
          {/* Fila 1 */}
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <div>
              <p className="text-xs font-bold text-gray-800">Cambiar Contraseña</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Actualiza tu clave de acceso institucional</p>
            </div>
            <button 
              onClick={() => onShowToast('Simulación: Solicitud de cambio de contraseña enviada al correo')}
              className="border border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900 bg-white hover:bg-gray-50 text-[10px] h-8 px-3 rounded-lg font-bold transition-colors shadow-sm"
            >
              Cambiar
            </button>
          </div>

          {/* Fila 2 */}
          <div className="flex justify-between items-center py-3 border-b border-gray-100">
            <div>
              <p className="text-xs font-bold text-gray-800">Notificaciones por Email</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Recibir alertas de revisión y correcciones por correo</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={notifEmail}
                onChange={() => {
                  setNotifEmail(!notifEmail);
                  onShowToast(`Notificaciones por correo ${!notifEmail ? 'activadas' : 'desactivadas'}`);
                }}
                className="sr-only peer" 
              />
              <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#39A900] shadow-inner"></div>
            </label>
          </div>

          {/* Fila 3 */}
          <div className="flex justify-between items-center py-3">
            <div>
              <p className="text-xs font-bold text-gray-800">Historial de Actividad</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Consultar las últimas IP y horas de inicio de sesión</p>
            </div>
            <button 
              onClick={() => onShowToast('Simulación: Abriendo log de accesos de seguridad (Última IP: 186.115.45.12)')}
              className="border border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900 bg-white hover:bg-gray-50 text-[10px] h-8 px-3 rounded-lg font-bold transition-colors shadow-sm"
            >
              Consultar
            </button>
          </div>
        </div>
      </div>

      {/* Banner Informativo */}
      <div className="bg-[#39A900]/5 border border-[#39A900]/20 rounded-xl p-4 shadow-sm">
        <div className="flex gap-3">
          <Info size={18} className="text-[#39A900] mt-0.5 flex-shrink-0" />
          <div className="space-y-1">
            <p className="text-xs font-bold text-gray-800">¿Necesitas actualizar datos sensibles?</p>
            <p className="text-[10px] text-gray-600 leading-normal">
              Para realizar cambios estructurales en tu número de cédula, área de especialidad asignada o cambiar la cuenta bancaria de nómina, por favor ponte en contacto directo con administración académica.
            </p>
            <div className="text-[10px] pt-1.5 space-y-0.5">
              <p className="text-[#39A900] font-bold">coordinacion@cgdssyamboro.sena.edu.co</p>
              <p className="text-gray-600 font-bold">Teléfono: (608) 836-1234 Ext. 201</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
