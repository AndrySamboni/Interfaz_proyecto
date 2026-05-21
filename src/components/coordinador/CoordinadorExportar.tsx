import React, { useState } from 'react';
import { Download, CheckSquare, Square, Eye, FileSpreadsheet, FileText, CheckCircle, Table } from 'lucide-react';
import { Instructor, mockInstructores } from '../../types';

interface CoordinadorExportarProps {
  onShowToast: (msg: string) => void;
}

export default function CoordinadorExportar({ onShowToast }: CoordinadorExportarProps) {
  const [selectedMes, setSelectedMes] = useState('Febrero 2025');
  const [selectedInstructores, setSelectedInstructores] = useState<number[]>(mockInstructores.map(i => i.id));
  
  // Elementos de plantilla
  const [includeDatosGenerales, setIncludeDatosGenerales] = useState(true);
  const [includeObligaciones, setIncludeObligaciones] = useState(true);
  const [includeDesplazamientos, setIncludeDesplazamientos] = useState(false);
  const [includeEvidencias, setIncludeEvidencias] = useState(true);

  // Formato de exportación
  const [formatoExportacion, setFormatoExportacion] = useState<'excel' | 'pdf' | 'csv'>('excel');

  const toggleInstructor = (id: number) => {
    setSelectedInstructores(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleAllInstructores = () => {
    if (selectedInstructores.length === mockInstructores.length) {
      setSelectedInstructores([]);
    } else {
      setSelectedInstructores(mockInstructores.map(i => i.id));
    }
  };

  const handleExportar = () => {
    if (selectedInstructores.length === 0) {
      onShowToast("Debe seleccionar al menos un instructor para exportar.");
      return;
    }

    const formatLabel = formatoExportacion.toUpperCase();
    onShowToast(`Consolidando planilla de ${selectedInstructores.length} contratistas. Generando archivo ${formatLabel}...`);
  };

  // Contenido simulado para la vista previa
  const countObligacionesCompiladas = includeObligaciones ? 17 : 0;
  const countRegistrosCompilados = selectedInstructores.length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Encabezado */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1 flex items-center gap-2">
          <FileSpreadsheet className="text-[#39A900]" />
          Consolidación y Exportación de Planillas
        </h2>
        <p className="text-sm text-gray-500">
          Consolide la planilla de firmas y evidencias de los instructores contratistas en un solo documento unificado.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* PANEL IZQUIERDO: Configuración de Exportación (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 space-y-5">
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2">
              Panel de Configuración
            </h3>

            {/* 1. Seleccionar Mes */}
            <div>
              <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">1. Periodo Mensual</label>
              <select
                value={selectedMes}
                onChange={(e) => setSelectedMes(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg h-10 px-3 text-xs text-gray-800 focus:border-[#39A900] focus:ring-2 focus:ring-[#39A900]/40 outline-none"
              >
                <option value="Febrero 2025">Febrero 2025</option>
                <option value="Enero 2025">Enero 2025</option>
                <option value="Diciembre 2024">Diciembre 2024</option>
                <option value="Noviembre 2024">Noviembre 2024</option>
              </select>
            </div>

            {/* 2. Seleccionar Instructores */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] text-gray-500 font-bold uppercase">2. Seleccionar Contratistas</label>
                <button 
                  onClick={toggleAllInstructores}
                  className="text-[10px] text-[#39A900] hover:underline font-bold"
                >
                  {selectedInstructores.length === mockInstructores.length ? 'Desmarcar Todos' : 'Seleccionar Todos'}
                </button>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-2.5 max-h-[160px] overflow-y-auto space-y-1.5 custom-scrollbar">
                {mockInstructores.map(inst => {
                  const isChecked = selectedInstructores.includes(inst.id);
                  return (
                    <button
                      key={inst.id}
                      onClick={() => toggleInstructor(inst.id)}
                      className="w-full flex items-center justify-between text-left p-1.5 rounded hover:bg-gray-100 transition-colors text-xs text-gray-700"
                    >
                      <div className="flex items-center gap-2">
                        {isChecked ? (
                          <CheckSquare size={14} className="text-[#39A900]" />
                        ) : (
                          <Square size={14} className="text-gray-400" />
                        )}
                        <span className={isChecked ? 'text-gray-900 font-medium' : ''}>{inst.nombre}</span>
                      </div>
                      <span className="text-[9px] bg-white text-gray-500 border border-gray-200 px-1.5 py-0.5 rounded uppercase">
                        {inst.area.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Componentes del Informe */}
            <div>
              <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">3. Secciones del Reporte</label>
              <div className="space-y-2 bg-gray-50 p-3 rounded-lg border border-gray-200">
                
                <label className="flex items-center gap-2.5 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    checked={includeDatosGenerales}
                    onChange={(e) => setIncludeDatosGenerales(e.target.checked)}
                    className="rounded bg-white border-gray-300 text-[#39A900] focus:ring-[#39A900] w-3.5 h-3.5"
                  />
                  <span>Datos Generales e Identificación</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    checked={includeObligaciones}
                    onChange={(e) => setIncludeObligaciones(e.target.checked)}
                    className="rounded bg-white border-gray-300 text-[#39A900] focus:ring-[#39A900] w-3.5 h-3.5"
                  />
                  <span>Las 17 Obligaciones Institucionales</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    checked={includeDesplazamientos}
                    onChange={(e) => setIncludeDesplazamientos(e.target.checked)}
                    className="rounded bg-white border-gray-300 text-[#39A900] focus:ring-[#39A900] w-3.5 h-3.5"
                  />
                  <span>Planilla de Desplazamientos SENA</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-xs text-gray-700">
                  <input
                    type="checkbox"
                    checked={includeEvidencias}
                    onChange={(e) => setIncludeEvidencias(e.target.checked)}
                    className="rounded bg-white border-gray-300 text-[#39A900] focus:ring-[#39A900] w-3.5 h-3.5"
                  />
                  <span>Metadatos de Disco Virtual</span>
                </label>

              </div>
            </div>

            {/* 4. Formato de descarga */}
            <div>
              <label className="block text-[10px] text-gray-500 font-bold uppercase mb-1.5">4. Formato de Salida</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setFormatoExportacion('excel')}
                  className={`h-9 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    formatoExportacion === 'excel'
                      ? 'bg-[#39A900]/10 border-[#39A900] text-[#39A900]'
                      : 'border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <FileSpreadsheet size={13} />
                  Excel
                </button>
                <button
                  onClick={() => setFormatoExportacion('pdf')}
                  className={`h-9 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    formatoExportacion === 'pdf'
                      ? 'bg-red-50 border-red-500 text-red-600'
                      : 'border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <FileText size={13} />
                  PDF
                </button>
                <button
                  onClick={() => setFormatoExportacion('csv')}
                  className={`h-9 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    formatoExportacion === 'csv'
                      ? 'bg-blue-50 border-blue-500 text-blue-600'
                      : 'border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-50 bg-white shadow-sm'
                  }`}
                >
                  <Table size={13} />
                  CSV
                </button>
              </div>
            </div>

            {/* Botón Principal */}
            <button
              onClick={handleExportar}
              className="w-full bg-[#39A900] hover:bg-[#2D8600] text-white font-bold h-10 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm shadow-md"
            >
              <Download size={16} />
              Consolidar y Exportar Reporte
            </button>

          </div>
        </div>

        {/* PANEL DERECHO: Vista Previa en Vivo (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 space-y-4 flex flex-col h-full min-h-[500px]">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                <Eye size={14} className="text-blue-500" />
                Vista Previa Interactiva
              </h3>
              <span className="text-[10px] text-gray-500 font-mono">Consolidación en Tiempo Real</span>
            </div>

            {/* Documento Consolidado */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex-1 space-y-6 text-left max-h-[480px] overflow-y-auto custom-scrollbar">
              
              {/* Encabezado del Formato */}
              <div className="border border-gray-300 p-4 rounded-lg bg-white shadow-sm text-center space-y-1">
                <div className="text-[10px] font-bold text-[#39A900] uppercase tracking-wide">Servicio Nacional de Aprendizaje - SENA</div>
                <div className="text-xs font-bold text-gray-800">REPORTE CONSOLIDADO DE INSTRUCTORES CONTRATISTAS</div>
                <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-1">Periodo: {selectedMes} | Centro de Gestión Yamboro</div>
              </div>

              {/* Parámetros Consolidados */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3 rounded-lg border border-gray-200 shadow-sm text-xs">
                <div>
                  <span className="block text-[9px] text-gray-500 uppercase">Mes Reporte</span>
                  <span className="font-semibold text-gray-800">{selectedMes}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-gray-500 uppercase">Contratistas</span>
                  <span className="font-semibold text-gray-800">{countRegistrosCompilados} de {mockInstructores.length}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-gray-500 uppercase">Obligaciones</span>
                  <span className="font-semibold text-gray-800">{countObligacionesCompiladas} activas</span>
                </div>
                <div>
                  <span className="block text-[9px] text-gray-500 uppercase">Formato Salida</span>
                  <span className="font-semibold text-[#39A900] uppercase font-bold">{formatoExportacion}</span>
                </div>
              </div>

              {/* Contenido Dinámico */}
              <div className="space-y-4">
                
                {/* 1. Datos Generales */}
                {includeDatosGenerales && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1">
                      1. Datos Generales del Contrato
                    </h4>
                    <div className="bg-white border border-gray-200 rounded p-2.5 space-y-1.5 text-[11px] shadow-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Centro:</span>
                        <span className="text-gray-700 font-medium">Centro de Gestión y Desarrollo Sostenible Surcolombiano</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Subdirector:</span>
                        <span className="text-gray-700 font-medium">Ing. Wilson Martínez Medina (Simulado)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Coordinadora:</span>
                        <span className="text-gray-700 font-medium">Ana María López Ruiz</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Lista de Contratistas Compilados */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1">
                    2. Contratistas Consolidados en la Planilla
                  </h4>
                  
                  {selectedInstructores.length === 0 ? (
                    <p className="text-[11px] text-orange-600 italic">No hay instructores seleccionados para consolidar.</p>
                  ) : (
                    <div className="space-y-1.5">
                      {mockInstructores.filter(i => selectedInstructores.includes(i.id)).map(inst => (
                        <div key={inst.id} className="flex justify-between items-center bg-white p-2 border border-gray-200 shadow-sm rounded text-[11px]">
                          <span className="text-gray-700 font-medium">{inst.nombre}</span>
                          <span className="text-[10px] text-gray-500 font-mono">C.C. {inst.cedula}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Las 17 Obligaciones */}
                {includeObligaciones && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1">
                      3. Obligaciones Incorporadas (GC GTH-F-062 V10)
                    </h4>
                    <p className="text-[11px] text-gray-600">
                      Se compilarán y concatenarán las bitácoras semanales correspondientes a las 17 obligaciones institucionales para cada uno de los {selectedInstructores.length} instructores seleccionados.
                    </p>
                  </div>
                )}

                {/* 4. Planilla Desplazamientos */}
                {includeDesplazamientos ? (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1">
                      4. Planilla de Desplazamientos SENA
                    </h4>
                    <div className="bg-white border border-gray-200 shadow-sm rounded p-2.5 text-[11px] text-gray-600">
                      Se anexarán las tablas de desplazamientos que justifican la ejecución de formación en subsedes o ambientes alternos.
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-gray-500 italic">Planilla de desplazamientos omitida.</p>
                )}

                {/* 5. Metadatos Evidencias */}
                {includeEvidencias && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider border-b border-gray-200 pb-1">
                      5. Disco Virtual de Evidencias (Drive / OneDrive)
                    </h4>
                    <div className="bg-[#39A900]/5 border border-[#39A900]/20 rounded p-2.5 flex items-start gap-2 shadow-sm">
                      <CheckCircle size={14} className="text-[#39A900] flex-shrink-0 mt-0.5" />
                      <p className="text-[11px] text-gray-700">
                        Se adjuntarán automáticamente los enlaces oficiales de las carpetas de almacenamiento virtual verificadas para cada contratista.
                      </p>
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
