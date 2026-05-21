import React, { useState } from 'react';
import { Search, Calendar, Filter, FileText, CheckCircle, Clock, AlertTriangle, Eye, ShieldAlert } from 'lucide-react';
import { Informe, Instructor, mockInstructores } from '../../types';
import { StatusBadge } from '../common';

interface CoordinadorHistorialProps {
  informes: Informe[];
  onShowToast: (msg: string) => void;
}

export default function CoordinadorHistorial({ informes, onShowToast }: CoordinadorHistorialProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEstado, setSelectedEstado] = useState('Todos');
  const [selectedMes, setSelectedMes] = useState('Todos');
  const [selectedArea, setSelectedArea] = useState('Todos');

  // Encontrar el instructor asociado a cada informe
  const getInstructorForInforme = (instructorId: number): Instructor | undefined => {
    return mockInstructores.find(inst => inst.id === instructorId);
  };

  // Obtener meses únicos presentes
  const mesesDisponibles = Array.from(new Set(informes.map(i => i.mes)));
  
  // Obtener áreas únicas
  const areasDisponibles = Array.from(new Set(mockInstructores.map(inst => inst.area)));

  // Filtrado de informes
  const filteredInformes = informes.filter(inf => {
    const inst = getInstructorForInforme(inf.instructorId);
    if (!inst) return false;

    const matchSearch = 
      inst.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inst.cedula.includes(searchTerm) ||
      inf.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchEstado = selectedEstado === 'Todos' || inf.estado === selectedEstado;
    const matchMes = selectedMes === 'Todos' || inf.mes === selectedMes;
    const matchArea = selectedArea === 'Todos' || inst.area === selectedArea;

    return matchSearch && matchEstado && matchMes && matchArea;
  });

  const handleVerDetalles = (informe: Informe) => {
    const inst = getInstructorForInforme(informe.instructorId);
    onShowToast(`Abriendo visor de evidencias para ${informe.id} - ${inst?.nombre || 'Instructor'}`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Encabezado */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1 flex items-center gap-2">
          <Calendar className="text-[#39A900]" />
          Historial y Trazabilidad General
        </h2>
        <p className="text-sm text-gray-500">
          Consulte la bitácora histórica de informes, firmas electrónicas y aprobaciones del Centro.
        </p>
      </div>

      {/* Barra de Filtros */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 space-y-4">
        <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Filter size={12} className="text-[#39A900]" />
          Filtros de búsqueda avanzada
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Buscador de instructor */}
          <div className="relative">
            <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">Instructor o ID</label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-gray-400" size={15} />
              <input
                type="text"
                placeholder="Nombre, cédula o radicado..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg h-10 pl-9 pr-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none placeholder-gray-400"
              />
            </div>
          </div>

          {/* Estado */}
          <div>
            <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">Estado del Informe</label>
            <select
              value={selectedEstado}
              onChange={(e) => setSelectedEstado(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
            >
              <option value="Todos">Todos los estados</option>
              <option value="Aprobado">Aprobados</option>
              <option value="En Revision">En Revisión</option>
              <option value="Requiere Correcciones">Requiere Correcciones</option>
              <option value="Pendiente de Entrega">Pendientes de Entrega</option>
            </select>
          </div>

          {/* Mes */}
          <div>
            <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">Periodo Mensual</label>
            <select
              value={selectedMes}
              onChange={(e) => setSelectedMes(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
            >
              <option value="Todos">Todos los meses</option>
              {mesesDisponibles.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Área */}
          <div>
            <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">Área Académica</label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
            >
              <option value="Todos">Todas las áreas</option>
              {areasDisponibles.map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Resultados */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
        
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <span className="text-xs font-bold text-gray-700">
            Resultados Encontrados: {filteredInformes.length} informes
          </span>
          {searchTerm || selectedEstado !== 'Todos' || selectedMes !== 'Todos' || selectedArea !== 'Todos' ? (
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedEstado('Todos');
                setSelectedMes('Todos');
                setSelectedArea('Todos');
              }}
              className="text-[11px] text-[#39A900] hover:underline font-bold"
            >
              Limpiar Filtros
            </button>
          ) : null}
        </div>

        {filteredInformes.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="inline-flex items-center justify-center bg-gray-100 text-gray-400 p-4 rounded-full border border-gray-200">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">No se encontraron informes</p>
              <p className="text-xs text-gray-500 mt-1">Intente cambiar el texto de búsqueda o los filtros aplicados.</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/80 text-[10px] text-gray-500 uppercase font-bold tracking-wider">
                  <th className="px-6 py-3.5">Código / ID</th>
                  <th className="px-6 py-3.5">Instructor</th>
                  <th className="px-6 py-3.5">Área / Cédula</th>
                  <th className="px-6 py-3.5">Periodo</th>
                  <th className="px-6 py-3.5">Entrega</th>
                  <th className="px-6 py-3.5">Estado</th>
                  <th className="px-6 py-3.5 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {filteredInformes.map((inf) => {
                  const inst = getInstructorForInforme(inf.instructorId);
                  return (
                    <tr key={inf.id} className="hover:bg-gray-50/80 transition-colors">
                      
                      {/* ID */}
                      <td className="px-6 py-4 font-mono font-bold text-gray-700">
                        {inf.id}
                      </td>

                      {/* Instructor */}
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{inst?.nombre || 'Desconocido'}</div>
                        <div className="text-[10px] text-gray-500 font-mono mt-0.5">{inst?.email}</div>
                      </td>

                      {/* Área */}
                      <td className="px-6 py-4 text-gray-600">
                        <div className="font-medium">{inst?.area}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">C.C. {inst?.cedula}</div>
                      </td>

                      {/* Periodo */}
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {inf.mes}
                      </td>

                      {/* Fecha Entrega */}
                      <td className="px-6 py-4 text-gray-600">
                        {inf.fechaEntrega}
                      </td>

                      {/* Estado */}
                      <td className="px-6 py-4">
                        <StatusBadge estado={inf.estado} />
                      </td>

                      {/* Acciones */}
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleVerDetalles(inf)}
                          className="text-xs border border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-700 px-2.5 py-1 rounded transition-colors inline-flex items-center gap-1.5 font-semibold bg-white shadow-sm"
                        >
                          <Eye size={12} />
                          Ver Soportes
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}
