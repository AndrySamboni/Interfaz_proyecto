import React, { useState } from 'react';
import { Download, Search, Calendar, FileText } from 'lucide-react';
import { Informe } from '../../types';
import { StatusBadge } from '../common';

interface InstructorHistorialProps {
  informes: Informe[];
  onShowToast: (msg: string) => void;
}

export default function InstructorHistorial({
  informes,
  onShowToast,
}: InstructorHistorialProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [monthFilter, setMonthFilter] = useState('todos');

  // Filtrado en tiempo real
  const filteredInformes = informes.filter((inf) => {
    const matchesSearch = 
      inf.mes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inf.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inf.revisadoPor && inf.revisadoPor.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesMonth = monthFilter === 'todos' || inf.mes.toLowerCase().includes(monthFilter.toLowerCase());

    return matchesSearch && matchesMonth;
  });

  // Agrupar por año (por ejemplo "2025" o "2024")
  const getYearOfInforme = (mes: string) => {
    const parts = mes.split(' ');
    return parts[parts.length - 1] || 'Otros';
  };

  const years = Array.from(new Set(filteredInformes.map((inf) => getYearOfInforme(inf.mes)))).sort((a, b) => b.localeCompare(a));

  const handleExportar = () => {
    onShowToast('Exportando historial de informes a planilla Excel (*.xlsx)...');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Historial de Informes</h2>
          <p className="text-sm text-gray-500">Todos tus informes entregados y su estado general</p>
        </div>
        <button 
          onClick={handleExportar}
          className="bg-[#39A900] hover:bg-[#2D8600] text-white text-xs h-9 px-4 rounded-lg font-bold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Download size={14} />
          Exportar Historial
        </button>
      </div>

      {/* Barra de Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por mes, ID o evaluador..." 
            className="w-full bg-white border border-gray-300 text-gray-800 rounded-lg h-9 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 placeholder:text-gray-400 shadow-sm"
          />
        </div>
        <select
          value={monthFilter}
          onChange={(e) => setMonthFilter(e.target.value)}
          className="bg-white border border-gray-300 text-gray-800 rounded-lg h-9 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 sm:w-[160px] shadow-sm"
        >
          <option value="todos">Todos los meses</option>
          <option value="enero">Enero</option>
          <option value="febrero">Febrero</option>
          <option value="noviembre">Noviembre</option>
          <option value="diciembre">Diciembre</option>
          <option value="octubre">Octubre</option>
        </select>
      </div>

      {/* Listado Agrupado por Año */}
      {filteredInformes.length === 0 ? (
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 text-center text-gray-500">
          No se encontraron informes que coincidan con los filtros.
        </div>
      ) : (
        <div className="space-y-6">
          {years.map((year) => {
            const informesDelAno = filteredInformes.filter((inf) => getYearOfInforme(inf.mes) === year);
            return (
              <div key={year} className="space-y-3">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-200 pb-1">{year}</p>
                <div className="space-y-3">
                  {informesDelAno.map((inf) => (
                    <div 
                      key={inf.id} 
                      className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-gray-800">{inf.mes}</span>
                          <span className="text-[10px] font-mono text-gray-400">ID: {inf.id}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <StatusBadge estado={inf.estado} />
                          <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                            <Calendar size={12} />
                            {inf.fechaEntrega}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 font-medium">
                        Revisado por: <span className="text-gray-700">{inf.revisadoPor || 'Pendiente de evaluación'}</span>
                      </p>

                      {inf.observacion && (
                        <div className="bg-gray-50 border border-gray-200 rounded p-2.5 mt-2.5">
                          <p className="text-[11px] text-gray-500 font-bold">Observación:</p>
                          <p className="text-[11px] text-gray-600 leading-relaxed italic mt-0.5">"{inf.observacion}"</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
