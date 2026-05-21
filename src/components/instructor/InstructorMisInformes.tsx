import React from 'react';
import { FileText, Download, Edit, Eye, MessageSquare } from 'lucide-react';
import { Informe } from '../../types';
import { StatusBadge } from '../common';

interface InstructorMisInformesProps {
  informes: Informe[];
  onCargarCorreccion: (informeId: string) => void;
  onShowToast: (msg: string) => void;
}

export default function InstructorMisInformes({
  informes,
  onCargarCorreccion,
  onShowToast,
}: InstructorMisInformesProps) {
  
  const handleDescargarPDF = (id: string) => {
    onShowToast(`Descargando copia PDF del informe ${id}...`);
  };

  const handleVerDetalle = (id: string) => {
    onShowToast(`Abriendo detalles del informe ${id} en modo lectura...`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Mis Informes</h2>
        <p className="text-sm text-gray-500">Historial de informes mensuales entregados en el CGDSS</p>
      </div>

      {/* Lista de Informes */}
      {informes.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-500 shadow-sm">
          No tienes informes cargados en este momento.
        </div>
      ) : (
        <div className="space-y-4">
          {informes.map((inf) => {
            const esCorreccion = inf.estado === "Requiere Correcciones";
            return (
              <div 
                key={inf.id}
                className={`rounded-xl p-5 border transition-all-300 shadow-sm ${
                  esCorreccion
                    ? 'bg-orange-50 border-orange-200 shadow-orange-100/50'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                
                {/* Cabecera Tarjeta */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-base font-bold text-gray-800">{inf.mes}</h3>
                    <p className="text-xs text-gray-500 mt-0.5 font-mono">ID: {inf.id}</p>
                  </div>
                  <StatusBadge estado={inf.estado} />
                </div>

                {/* Grid Detalles */}
                <div className="grid grid-cols-3 gap-4 text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div>
                    <span className="text-gray-400 font-bold block uppercase">Entrega</span>
                    <span className="text-gray-800 font-semibold mt-0.5 block">{inf.fechaEntrega}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase">Revisión</span>
                    <span className="text-gray-800 font-semibold mt-0.5 block">{inf.fechaRevision || '—'}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase">Revisado Por</span>
                    <span className="text-gray-800 font-semibold mt-0.5 block">{inf.revisadoPor || 'Pendiente'}</span>
                  </div>
                </div>

                {/* Observaciones / Correcciones */}
                {inf.observacion && (
                  <div className="bg-white rounded-lg p-3.5 mb-4 border border-gray-200 flex gap-2.5 items-start shadow-sm">
                    <MessageSquare size={16} className={`mt-0.5 flex-shrink-0 ${esCorreccion ? 'text-orange-500' : 'text-gray-400'}`} />
                    <div>
                      <p className="text-xs font-bold text-gray-700">Observaciones del Evaluador:</p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-1 italic">
                        "{inf.observacion}"
                      </p>
                    </div>
                  </div>
                )}

                {/* Acciones */}
                <div className="flex gap-2 justify-end border-t border-gray-100 pt-3">
                  {esCorreccion && (
                    <button
                      onClick={() => onCargarCorreccion(inf.id)}
                      className="bg-orange-500 hover:bg-orange-600 text-white text-xs h-8 px-3 rounded-lg font-bold flex items-center gap-1 transition-colors shadow-sm"
                    >
                      <Edit size={12} />
                      Cargar Corrección
                    </button>
                  )}
                  <button
                    onClick={() => handleVerDetalle(inf.id)}
                    className="border border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50 text-xs h-8 px-3 rounded-lg font-bold flex items-center gap-1 transition-colors bg-white shadow-sm"
                  >
                    <Eye size={12} />
                    Ver Detalle
                  </button>
                  <button
                    onClick={() => handleDescargarPDF(inf.id)}
                    className="border border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50 text-xs h-8 px-3 rounded-lg font-bold flex items-center gap-1 transition-colors bg-white shadow-sm"
                  >
                    <Download size={12} />
                    Descargar PDF
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
