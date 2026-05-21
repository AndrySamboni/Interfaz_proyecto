import React, { useState } from 'react';
import { Mail, Phone, Calendar, FileText, UserMinus, Search, Eye, Clock } from 'lucide-react';
import { Instructor } from '../../types';

interface CoordinadorInstructoresProps {
  instructores: Instructor[];
  onActualizarInstructorEstado: (id: number, nuevoEstado: Instructor['estado']) => void;
  onShowToast: (msg: string) => void;
}

export default function CoordinadorInstructores({
  instructores,
  onActualizarInstructorEstado,
  onShowToast,
}: CoordinadorInstructoresProps) {
  const [activeSubTab, setActiveSubTab] = useState<'Activo' | 'Inactivo'>('Activo');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtrado de instructores
  const filteredInstructores = instructores.filter((inst) => {
    const matchesTab = inst.estado === activeSubTab;
    const matchesQuery = 
      inst.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.cedula.includes(searchQuery) ||
      inst.area.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesQuery;
  });

  const countActivos = instructores.filter(i => i.estado === 'Activo').length;
  const countInactivos = instructores.filter(i => i.estado === 'Inactivo').length;

  // Función para obtener iniciales
  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0] ? parts[0][0].toUpperCase() : 'IN';
  };

  const handleEliminar = (id: number, nombre: string) => {
    onActualizarInstructorEstado(id, 'Inactivo');
    onShowToast(`Instructor "${nombre}" ha sido desactivado y movido a inactivos.`);
  };

  const handleReactivar = (id: number, nombre: string) => {
    onActualizarInstructorEstado(id, 'Activo');
    onShowToast(`Instructor "${nombre}" ha sido reactivado exitosamente.`);
  };

  const handleVerPerfil = (nombre: string) => {
    onShowToast(`Abriendo expediente contractual y de afiliación de ${nombre}...`);
  };

  const handleVerHistorial = (nombre: string) => {
    onShowToast(`Abriendo historial de entregas de ${nombre}...`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1 font-sans">Instructores</h2>
        <p className="text-sm text-gray-500">Gestión de personal de contratación, tasas de cumplimiento e historial de informes</p>
      </div>

      {/* Buscador */}
      <div className="relative">
        <Search size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar instructor por nombre, cédula o área académica..." 
          className="w-full bg-white border border-gray-300 text-gray-800 rounded-lg h-10 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 focus:border-[#39A900] placeholder:text-gray-400 shadow-sm"
        />
      </div>

      {/* Tabs Pills */}
      <div className="flex gap-2 p-1 bg-gray-100 border border-gray-200 rounded-lg w-fit">
        <button
          onClick={() => setActiveSubTab('Activo')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
            activeSubTab === 'Activo'
              ? 'bg-[#39A900] text-white shadow'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Activos ({countActivos})
        </button>
        <button
          onClick={() => setActiveSubTab('Inactivo')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
            activeSubTab === 'Inactivo'
              ? 'bg-[#39A900] text-white shadow'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Inactivos ({countInactivos})
        </button>
      </div>

      {/* Listado */}
      {filteredInstructores.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-400 shadow-sm">
          No hay instructores en esta categoría que coincidan con la búsqueda.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredInstructores.map((inst) => {
            const initials = getInitials(inst.nombre);
            const esInactivo = inst.estado === 'Inactivo';

            return (
              <div 
                key={inst.id}
                className={`bg-white border border-gray-200 rounded-xl p-5 transition-all duration-300 shadow-sm ${
                  esInactivo ? 'opacity-60 bg-gray-50' : 'hover:border-[#39A900]/40 hover:shadow-md'
                }`}
              >
                
                {/* Cabecera Instructor */}
                <div className="flex items-start gap-4">
                  
                  {/* Iniciales círculo */}
                  <div className="bg-[#39A900] text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {initials}
                  </div>

                  {/* Detalle Texto */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-gray-800 leading-tight">{inst.nombre}</p>
                        <p className="text-xs text-gray-500 mt-0.5 font-medium">C.C. {inst.cedula}</p>
                      </div>
                      
                      {/* Badges */}
                      <div className="flex items-center gap-2">
                        <span className="bg-[#39A900]/10 text-[#39A900] border border-[#39A900]/20 text-[10px] px-2.5 py-0.5 rounded-full font-semibold">
                          {inst.area}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          esInactivo ? 'bg-gray-200 text-gray-600' : 'bg-[#39A900] text-white'
                        }`}>
                          {inst.estado}
                        </span>
                      </div>
                    </div>

                    {/* Fila Metadatos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs text-gray-600 border-y border-gray-100 py-3 mt-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Mail size={12} className="text-gray-400 flex-shrink-0" />
                        <span className="truncate">{inst.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone size={12} className="text-gray-400 flex-shrink-0" />
                        <span>{inst.telefono}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-gray-400 flex-shrink-0" />
                        <span>{inst.fechaIngreso}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FileText size={12} className="text-gray-400 flex-shrink-0" />
                        <span>{inst.totalInformes} informes</span>
                      </div>
                    </div>

                    {/* Tasa Aprobación y Botones */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-gray-500">
                        Desempeño:{' '}
                        <span className="text-[#39A900] font-bold text-sm">{inst.tasaAprobacion}%</span>
                        {' '}aprobación general
                      </p>

                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleVerPerfil(inst.nombre)}
                          className="border border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-800 text-xs h-8 px-3 rounded-lg font-medium transition-colors bg-white"
                        >
                          Ver Perfil
                        </button>
                        <button
                          onClick={() => handleVerHistorial(inst.nombre)}
                          className="border border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-800 text-xs h-8 px-3 rounded-lg font-medium transition-colors bg-white"
                        >
                          Historial
                        </button>
                        
                        {esInactivo ? (
                          <button
                            onClick={() => handleReactivar(inst.id, inst.nombre)}
                            className="border border-[#39A900] text-[#39A900] hover:bg-[#39A900]/10 text-xs h-8 px-3 rounded-lg font-bold transition-colors bg-white"
                          >
                            Reactivar
                          </button>
                        ) : (
                          <button
                            onClick={() => handleEliminar(inst.id, inst.nombre)}
                            className="border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 text-xs h-8 px-3 rounded-lg font-medium transition-colors bg-white"
                          >
                            Eliminar
                          </button>
                        )}
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
