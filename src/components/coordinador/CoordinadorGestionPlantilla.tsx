import React, { useState } from 'react';
import { FileText, Edit2, Check, Download, AlertCircle, RefreshCw } from 'lucide-react';

interface Obligacion {
  id: number;
  texto: string;
}

interface CoordinadorGestionPlantillaProps {
  onShowToast: (msg: string) => void;
}

export default function CoordinadorGestionPlantilla({ onShowToast }: CoordinadorGestionPlantillaProps) {
  const [obligaciones, setObligaciones] = useState<Obligacion[]>([
    { id: 1, texto: "Ejecutar los procesos de formación profesional integral con base en los lineamientos pedagógicos y la planeación pedagógica institucional." },
    { id: 2, texto: "Planear el desarrollo de las actividades de enseñanza-aprendizaje-evaluación de los programas de formación, según el diseño curricular." },
    { id: 3, texto: "Evaluar el proceso de aprendizaje de los aprendices según criterios de evaluación establecidos en el programa de formación y directrices institucionales." },
    { id: 4, texto: "Diseñar, adaptar y adecuar guías de aprendizaje, instrumentos de evaluación y recursos didácticos según la metodología SENA." },
    { id: 5, texto: "Registrar oportunamente en el sistema de gestión académica (Sofía Plus) los juicios de evaluación y las novedades de los aprendices." },
    { id: 6, texto: "Orientar los procesos formativos aplicando metodologías activas y el uso de tecnologías de la información y la comunicación (TIC)." },
    { id: 7, texto: "Ejecutar planes de mejoramiento académico para los aprendices que lo requieran, de acuerdo con el debido proceso institucional." },
    { id: 8, texto: "Participar activamente en los comités de evaluación y seguimiento, aportando información oportuna sobre el rendimiento de los aprendices." },
    { id: 9, texto: "Participar en las reuniones de equipo pedagógico, de área, coordinaciones académicas y demás convocatorias institucionales." },
    { id: 10, texto: "Acompañar y evaluar el desarrollo de la etapa práctica de los aprendices de acuerdo con las modalidades y normatividad vigentes." },
    { id: 11, texto: "Promover la cultura física, el autocuidado, el cuidado del medio ambiente y los valores éticos en la comunidad educativa." },
    { id: 12, texto: "Apoyar las actividades de bienestar al aprendiz, emprendimiento, investigación aplicada e innovación en el centro de formación." },
    { id: 13, texto: "Custodiar y velar por el buen uso y mantenimiento de los ambientes de aprendizaje, equipos, herramientas y materiales asignados." },
    { id: 14, texto: "Cumplir con las directrices de seguridad y salud en el trabajo (SST) del SENA en el desarrollo de todas las actividades formativas." },
    { id: 15, texto: "Mantener actualizada la información de la hoja de vida, soportes académicos y certificaciones en las plataformas dispuestas por la entidad." },
    { id: 16, texto: "Elaborar y presentar oportunamente el informe de actividades mensual (GTH-F-062) con los soportes de ejecución exigidos." },
    { id: 17, texto: "Apoyar los procesos de autoevaluación, aseguramiento de la calidad y certificación de los programas formativos del centro." },
  ]);

  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');
  const [version, setVersion] = useState('V10');
  const [codigoFormato, setCodigoFormato] = useState('GC-GTH-F-062');

  const handleEditStart = (obligacion: Obligacion) => {
    setEditId(obligacion.id);
    setEditText(obligacion.texto);
  };

  const handleEditSave = (id: number) => {
    if (!editText.trim()) {
      onShowToast("El texto de la obligación no puede estar vacío");
      return;
    }
    setObligaciones(prev => prev.map(o => o.id === id ? { ...o, texto: editText } : o));
    setEditId(null);
    onShowToast(`Obligación #${id} actualizada con éxito en la plantilla`);
  };

  const handleCancelEdit = () => {
    setEditId(null);
  };

  const handleDownloadTemplate = (formato: string) => {
    onShowToast(`Descargando plantilla ${codigoFormato} ${version} en formato ${formato}...`);
  };

  const handleResetTemplate = () => {
    if (window.confirm("¿Está seguro de que desea restaurar los textos por defecto de la plantilla institucional?")) {
      // Restauración simple
      onShowToast("Plantilla restablecida a la versión estándar del SENA");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Encabezado */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1 font-sans">Plantilla de Obligaciones Contractuales</h2>
        <p className="text-sm text-gray-500">Administra las 17 obligaciones que los instructores deben evidenciar mensualmente</p>
      </div>

      {/* Stats/Info Bar */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-100 rounded-lg p-2 text-blue-600">
            <FileText size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-blue-900">Plantilla Activa v2.1</p>
            <p className="text-xs text-blue-700 mt-0.5">Última modificación: 01 Enero 2025</p>
          </div>
        </div>
        <button className="bg-white border border-blue-300 text-blue-700 hover:bg-blue-50 text-xs h-8 px-4 rounded-lg font-bold flex items-center gap-1.5 transition-colors shadow-sm">
          <Download size={14} />
          Exportar PDF
        </button>
      </div>

      {/* Info Formato Activo */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-sm">
        <div>
          <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Nombre del Formato</label>
          <div className="text-sm text-gray-800 font-semibold">Informe Mensual de Actividades de Contratistas</div>
        </div>
        <div>
          <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Código Oficial SENA</label>
          <input 
            type="text" 
            value={codigoFormato} 
            onChange={(e) => setCodigoFormato(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-lg h-9 px-3 text-sm text-gray-800 focus:border-[#39A900] focus:ring-1 focus:ring-[#39A900] outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Versión Activa</label>
          <select 
            value={version} 
            onChange={(e) => setVersion(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-lg h-9 px-3 text-sm text-gray-800 focus:border-[#39A900] focus:ring-1 focus:ring-[#39A900] outline-none"
          >
            <option value="V09">Versión 09 (Anterior)</option>
            <option value="V10">Versión 10 (Actual)</option>
            <option value="V11">Versión 11 (Borrador)</option>
          </select>
        </div>
      </div>

      {/* Grid Central */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Panel Izquierdo: Descargas de Formatos */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-gray-800 border-b border-gray-100 pb-2 flex items-center gap-1.5">
              Descargar Formatos Vacíos
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Formatos estándar aprobados por el SIGA (Sistema Integrado de Gestión y Autocontrol del SENA) para distribución.
            </p>
            
            <div className="space-y-2 pt-2">
              <button 
                onClick={() => handleDownloadTemplate('Word')}
                className="w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-3 text-left flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 p-2 rounded-lg group-hover:bg-blue-200 transition-colors">
                    <FileText size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">Formato en MS Word</p>
                    <p className="text-[10px] text-gray-500">{codigoFormato} - {version}.docx</p>
                  </div>
                </div>
                <Download size={14} className="text-gray-400 group-hover:text-gray-600" />
              </button>

              <button 
                onClick={() => handleDownloadTemplate('Excel')}
                className="w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-3 text-left flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-[#39A900]/10 text-[#39A900] p-2 rounded-lg group-hover:bg-[#39A900]/20 transition-colors">
                    <FileText size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">Formato en MS Excel</p>
                    <p className="text-[10px] text-gray-500">Planilla GC F-062.xlsx</p>
                  </div>
                </div>
                <Download size={14} className="text-gray-400 group-hover:text-gray-600" />
              </button>
            </div>

            <div className="bg-[#39A900]/5 border border-[#39A900]/20 rounded-lg p-3.5 flex gap-2">
              <AlertCircle size={16} className="text-[#39A900] flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Cualquier cambio realizado en las 17 obligaciones de esta sección se verá reflejado inmediatamente en los formularios de los instructores al diligenciar sus informes mensuales.
              </p>
            </div>
          </div>
        </div>

        {/* Panel Derecho: Lista de Obligaciones */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-gray-800">
                Las 17 Obligaciones Contractuales ({codigoFormato} {version})
              </h3>
              <div className="flex gap-2">
                <button 
                  onClick={handleResetTemplate}
                  className="bg-gray-100 text-gray-600 hover:bg-gray-200 px-2 py-1 rounded flex items-center gap-1 text-[10px] font-bold"
                >
                  <RefreshCw size={10} /> Restaurar Original
                </button>
                <span className="bg-gray-100 text-gray-600 border border-gray-200 px-2 py-1 rounded text-[10px] font-bold">
                  17 ítems activos
                </span>
              </div>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
              {obligaciones.map((o) => (
                <div 
                  key={o.id} 
                  className={`p-4 rounded-lg border transition-all ${
                    editId === o.id 
                      ? 'bg-amber-50 border-amber-300' 
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="bg-[#39A900]/10 text-[#39A900] border border-[#39A900]/20 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Obligación #{o.id}
                        </span>
                      </div>
                      
                      {editId === o.id ? (
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full bg-white border border-amber-300 rounded-lg p-3 text-xs text-gray-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none min-h-[80px] resize-y"
                        />
                      ) : (
                        <p className="text-xs text-gray-600 leading-relaxed font-medium">
                          {o.texto}
                        </p>
                      )}
                    </div>

                    <div className="flex-shrink-0">
                      {editId === o.id ? (
                        <div className="flex gap-1.5">
                          <button
                            onClick={handleCancelEdit}
                            className="border border-gray-300 hover:bg-gray-200 text-gray-500 p-2 rounded-lg transition-colors flex items-center justify-center"
                            title="Cancelar"
                          >
                            <AlertCircle size={14} />
                          </button>
                          <button
                            onClick={() => handleEditSave(o.id)}
                            className="bg-[#39A900] hover:bg-[#2D8600] text-white p-2 rounded-lg transition-colors flex items-center justify-center"
                            title="Guardar cambios"
                          >
                            <Check size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleEditStart(o)}
                          className="border border-gray-200 bg-white hover:border-gray-300 text-gray-400 hover:text-gray-600 p-2 rounded-lg transition-colors flex items-center justify-center shadow-sm"
                          title="Editar obligación"
                        >
                          <Edit2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
