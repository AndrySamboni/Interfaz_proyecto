import React, { useState } from 'react';
import { FileText, Download, Play, Table, Film, Eye, X } from 'lucide-react';
import { Modal } from '../common';

interface InstructorPlantillasProps {
  onShowToast: (msg: string) => void;
}

export default function InstructorPlantillas({ onShowToast }: InstructorPlantillasProps) {
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);

  const plantillas = [
    {
      id: 1,
      titulo: 'Plantilla Informe Mensual GC',
      formato: 'PDF',
      tamano: '245 KB',
      version: 'v2.3',
      actualizado: 'Enero 2025',
      color: 'red',
    },
    {
      id: 2,
      titulo: 'Formato de Asistencia de Aprendices',
      formato: 'Excel',
      tamano: '120 KB',
      version: 'v1.5',
      actualizado: 'Diciembre 2024',
      color: 'green',
    },
    {
      id: 3,
      titulo: 'Guía para Registro de Evidencias Fotográficas',
      formato: 'PDF',
      tamano: '512 KB',
      version: 'v1.2',
      actualizado: 'Noviembre 2024',
      color: 'red',
    },
    {
      id: 4,
      titulo: 'Formato de Actividades Prácticas de Taller',
      formato: 'Word',
      tamano: '185 KB',
      version: 'v2.0',
      actualizado: 'Enero 2025',
      color: 'blue',
    },
  ];

  const handleDescargar = (titulo: string) => {
    onShowToast(`Descargando archivo: "${titulo}"...`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Plantillas y Documentos</h2>
        <p className="text-sm text-gray-500">Recursos y formatos oficiales autorizados para tus informes mensuales</p>
      </div>

      {/* Grid de Plantillas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plantillas.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-gray-300 transition-colors">
            <div className="flex items-start gap-3">
              {/* Icono Dinámico según formato */}
              {item.color === 'red' && (
                <div className="bg-red-50 rounded-lg p-2.5 text-red-500 flex-shrink-0">
                  <FileText size={20} />
                </div>
              )}
              {item.color === 'green' && (
                <div className="bg-green-50 rounded-lg p-2.5 text-green-500 flex-shrink-0">
                  <Table size={20} />
                </div>
              )}
              {item.color === 'blue' && (
                <div className="bg-blue-50 rounded-lg p-2.5 text-blue-500 flex-shrink-0">
                  <FileText size={20} />
                </div>
              )}
              
              <div>
                <p className="text-sm font-bold text-gray-800 leading-snug">{item.titulo}</p>
                <p className="text-xs text-gray-500 mt-1 font-medium">
                  {item.formato} · {item.tamano} · {item.version}
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">Actualizado: {item.actualizado}</p>
              </div>
            </div>

            <button 
              onClick={() => handleDescargar(item.titulo)}
              className="bg-white text-gray-700 hover:text-gray-900 hover:bg-gray-50 border border-gray-300 text-xs h-9 rounded-lg w-full font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <Download size={13} />
              Descargar Plantilla
            </button>
          </div>
        ))}

        {/* Card Tutorial (Col span 2) */}
        <div className="col-span-1 md:col-span-2 bg-white border border-gray-200 shadow-sm rounded-xl p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-50 rounded-lg p-3 text-purple-600 flex-shrink-0">
                <Play size={20} className="fill-purple-600/20" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">Tutorial de Carga de Informes</p>
                <p className="text-xs text-gray-500 mt-0.5">Video Instructivo · 25 MB · v1.0</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Aprende el paso a paso del llenado de obligaciones y firma digital</p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsTutorialOpen(true)}
              className="border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs h-9 px-4 rounded-lg font-bold flex items-center gap-1.5 transition-colors w-full sm:w-auto justify-center shadow-sm"
            >
              <Film size={14} />
              Ver Tutorial
            </button>
          </div>
        </div>

      </div>

      {/* Modal interactivo de reproducción de video */}
      <Modal 
        isOpen={isTutorialOpen} 
        onClose={() => setIsTutorialOpen(false)} 
        title="Tutorial de Elaboración de Informes"
      >
        <div className="space-y-4">
          <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center border border-gray-800 shadow-inner">
            <Film size={48} className="text-gray-700 animate-pulse" />
            <span className="absolute bottom-3 left-3 bg-[#39A900] text-white text-[10px] px-2 py-0.5 rounded font-bold shadow-sm">
              VIDEO PLAYING (0:00 / 3:45)
            </span>
          </div>
          <div className="space-y-1.5">
            <p className="text-xs text-gray-800 font-bold">Instrucciones Rápidas del Video:</p>
            <ul className="list-disc pl-4 text-[11px] text-gray-600 space-y-1">
              <li>El paso 1 genera la parte contractual de obligaciones en PDF.</li>
              <li>Asegúrate de detallar las acciones realizadas para cada una de las 17 directrices.</li>
              <li>En el paso 2, el PDF final debe subirse obligatoriamente firmado en formato PDF original.</li>
            </ul>
          </div>
          <div className="flex justify-end pt-2 border-t border-gray-200">
            <button
              onClick={() => setIsTutorialOpen(false)}
              className="bg-[#39A900] hover:bg-[#2D8600] text-white px-4 h-8 rounded-lg text-xs font-bold shadow-sm"
            >
              Entendido
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
