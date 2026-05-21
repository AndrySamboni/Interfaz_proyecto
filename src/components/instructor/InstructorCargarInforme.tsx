import React, { useState } from 'react';
import { Upload, FileText, Trash2, FolderOpen, Folder, Check, AlertCircle, Save, Printer } from 'lucide-react';
import { Instructor, Informe } from '../../types';

interface InstructorCargarInformeProps {
  instructor: Instructor;
  onCargarInforme: (nuevoInforme: Informe) => void;
  onShowToast: (msg: string) => void;
  onNavigate: (tab: string) => void;
}

export default function InstructorCargarInforme({
  instructor,
  onCargarInforme,
  onShowToast,
  onNavigate,
}: InstructorCargarInformeProps) {
  // Estado general de pasos: 1 = Generar Informe GC, 2 = Cargar Informe GF
  const [pasoActive, setPasoActive] = useState<1 | 2>(1);

  // Sub-tabs del Paso 1: 1 = Datos Generales, 2 = Obligaciones, 3 = Desplazamientos, 4 = Resumen
  const [subTabActive, setSubTabActive] = useState<1 | 2 | 3 | 4>(1);

  // ==========================================
  // ESTADOS DEL PASO 1 (Informe GC)
  // ==========================================
  const [mesGC, setMesGC] = useState('Febrero 2025');
  const [contratoGC, setContratoGC] = useState('2025-001');
  const [supervisorGC, setSupervisorGC] = useState('Ing. Juan Pérez');

  // Acciones en las 17 obligaciones (inicialmente vacías)
  const [obligacionesAcciones, setObligacionesAcciones] = useState<Record<number, string>>({
    1: 'Se dictaron clases de programación en TypeScript a la ficha 2501234.',
    2: 'Apoyo en el proceso de inducción de los nuevos aprendices de la jornada diurna.',
    3: 'Socialización del reglamento del aprendiz del SENA.',
    4: 'Elaboración de guías y planeación pedagógica de la competencia de Bases de Datos.',
  });

  const las17Obligaciones = [
    "Orientar la formación y acompañar de forma permanente a los aprendices",
    "Participar y apoyar los procesos de inducción a aprendices",
    "Informar y orientar el cumplimiento del decreto (Ley 397 de 2013)",
    "Elaborar, ejecutar y hacer seguimiento al proyecto de formación",
    "Registrar en el SOFIA Plus la asistencia diaria",
    "Elaborar y entregar a los aprendices las guías de aprendizaje",
    "Diligenciar y entregar los instrumentos de evaluación",
    "Reportar al coordinador académico las novedades",
    "Pantallazos del portafolio del instructor en SOFIA Plus",
    "Dar cumplimiento a la normativa de formación complementaria o virtual",
    "Realizar seguimiento a etapa productiva cuando sea asignado",
    "Cuidar y salvaguardar los bienes del SENA",
    "Asistir puntualmente a las jornadas de formación programadas",
    "Mantener actualizado el registro de aprendices en plataforma",
    "Participar en las reuniones de área y de coordinación académica",
    "Entregar informes de avance de proyectos formativos",
    "Cumplir con las directrices del sistema de gestión de calidad"
  ];

  // Desplazamientos: 3 iniciales vacíos
  const [desplazamientos, setDesplazamientos] = useState([
    { id: 1, orden: '', destino: '', fechaIni: '', fechaFin: '' },
    { id: 2, orden: '', destino: '', fechaIni: '', fechaFin: '' },
    { id: 3, orden: '', destino: '', fechaIni: '', fechaFin: '' },
  ]);

  const handleAddDesplazamiento = () => {
    const newId = desplazamientos.length > 0 ? Math.max(...desplazamientos.map(d => d.id)) + 1 : 1;
    setDesplazamientos([
      ...desplazamientos,
      { id: newId, orden: '', destino: '', fechaIni: '', fechaFin: '' }
    ]);
    onShowToast('Desplazamiento agregado');
  };

  const handleRemoveDesplazamiento = (id: number) => {
    setDesplazamientos(desplazamientos.filter(d => d.id !== id));
    onShowToast('Desplazamiento eliminado');
  };

  const handleUpdateDesplazamiento = (id: number, field: string, value: string) => {
    setDesplazamientos(desplazamientos.map(d => {
      if (d.id === id) {
        return { ...d, [field]: value };
      }
      return d;
    }));
  };

  const handleObligacionChange = (index: number, text: string) => {
    setObligacionesAcciones({
      ...obligacionesAcciones,
      [index]: text
    });
  };

  const handleGenerarPDF = () => {
    onShowToast('¡PDF del Informe GC generado correctamente! Formato GTH-F-062 V10.');
    // Pasar automáticamente al Paso 2
    setPasoActive(2);
  };

  const handleGuardarBorrador = () => {
    onShowToast('Borrador del informe guardado exitosamente.');
  };

  // ==========================================
  // ESTADOS DEL PASO 2 (Informe GF)
  // ==========================================
  const [mesGF, setMesGF] = useState('Febrero 2025');
  const [contratoGF, setContratoGF] = useState('2025-001');
  const [carpetaCreada, setCarpetaCreada] = useState(false);
  const [pdfCargado, setPdfCargado] = useState(false);
  const [pdfName, setPdfName] = useState('');

  const handleCrearCarpeta = () => {
    setCarpetaCreada(true);
    onShowToast('Carpeta "GF - Febrero de 2025" creada exitosamente.');
  };

  const handleSeleccionarPDF = () => {
    setPdfCargado(true);
    setPdfName('INFORME_GF_FEBRERO_2025_MARIA_LOPEZ.pdf');
    onShowToast('PDF cargado exitosamente (12.4 MB).');
  };

  const handleEnviarInformeGF = () => {
    if (!pdfCargado) {
      onShowToast('Error: Debes cargar el archivo PDF antes de enviar.');
      return;
    }

    // Generar un ID único simulado
    const nuevoId = `INF-2025-${String(Math.floor(Math.random() * 900) + 100)}`;
    const nuevoReporte: Informe = {
      id: nuevoId,
      instructorId: instructor.id,
      mes: mesGF,
      estado: 'En Revision',
      fechaEntrega: new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }),
      diasEspera: 1,
    };

    onCargarInforme(nuevoReporte);
    onShowToast('¡Informe GF enviado a revisión del Coordinador exitosamente!');
    // Redirigir a "Mis Informes"
    onNavigate('informes');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Cargar Informe Mensual</h2>
          <p className="text-sm text-gray-500">Completa los pasos para entregar tu informe institucional</p>
        </div>
      </div>

      {/* 2 Tabs de Paso */}
      <div className="flex gap-2 p-1 bg-white border border-gray-200 shadow-sm rounded-lg w-fit mb-6">
        <button
          onClick={() => setPasoActive(1)}
          className={`px-4 py-2 text-sm font-bold rounded-md transition-all-300 flex items-center gap-2 ${
            pasoActive === 1
              ? 'bg-[#39A900] text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <span className={`flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold ${pasoActive === 1 ? 'bg-white/20' : 'bg-gray-100'}`}>1</span>
          Paso 1: Generar Informe GC
        </button>
        <button
          onClick={() => setPasoActive(2)}
          className={`px-4 py-2 text-sm font-bold rounded-md transition-all-300 flex items-center gap-2 ${
            pasoActive === 2
              ? 'bg-[#39A900] text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <span className={`flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold ${pasoActive === 2 ? 'bg-white/20' : 'bg-gray-100'}`}>2</span>
          Paso 2: Cargar Informe GF
        </button>
      </div>

      {/* CONTENIDO SEGÚN PASO */}
      {pasoActive === 1 ? (
        <div className="space-y-6">
          
          {/* Header Paso 1 */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-gray-200 shadow-sm rounded-xl px-5 py-4">
            <div>
              <p className="text-sm font-bold text-gray-800">Formato de Gestión Contractual</p>
              <p className="text-xs text-gray-500">Formato Oficial SENA GTH-F-062 V10</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handleGuardarBorrador}
                className="border border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50 hover:text-gray-800 rounded-lg h-9 px-4 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Save size={14} />
                Guardar Borrador
              </button>
              <button 
                onClick={handleGenerarPDF}
                className="bg-[#39A900] hover:bg-[#2D8600] text-white rounded-lg h-9 px-4 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Printer size={14} />
                Generar PDF y Continuar
              </button>
            </div>
          </div>

          {/* 4 sub-tabs */}
          <div className="border-b border-gray-200 flex gap-6 overflow-x-auto">
            <button
              onClick={() => setSubTabActive(1)}
              className={`text-sm pb-3 font-bold transition-all duration-300 ${
                subTabActive === 1 
                  ? 'border-b-2 border-[#39A900] text-[#39A900]' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Datos Generales
            </button>
            <button
              onClick={() => setSubTabActive(2)}
              className={`text-sm pb-3 font-bold transition-all duration-300 ${
                subTabActive === 2 
                  ? 'border-b-2 border-[#39A900] text-[#39A900]' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              17 Obligaciones
            </button>
            <button
              onClick={() => setSubTabActive(3)}
              className={`text-sm pb-3 font-bold transition-all duration-300 ${
                subTabActive === 3 
                  ? 'border-b-2 border-[#39A900] text-[#39A900]' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Desplazamientos
            </button>
            <button
              onClick={() => setSubTabActive(4)}
              className={`text-sm pb-3 font-bold transition-all duration-300 ${
                subTabActive === 4 
                  ? 'border-b-2 border-[#39A900] text-[#39A900]' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Resumen
            </button>
          </div>

          {/* SUB-TABS INTERNOS */}
          {subTabActive === 1 && (
            <div className="space-y-8 bg-white border border-gray-200 shadow-sm rounded-xl p-6">
              
              {/* Información del Informe */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Información del Informe</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Ciudad y Departamento</label>
                    <input 
                      type="text" 
                      value="Pitalito Huila" 
                      disabled 
                      className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Mes del Informe</label>
                    <select 
                      value={mesGC}
                      onChange={(e) => setMesGC(e.target.value)}
                      className="bg-white border border-gray-300 text-gray-800 rounded-lg h-10 px-3 text-sm focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    >
                      <option>Enero 2025</option>
                      <option>Febrero 2025</option>
                      <option>Marzo 2025</option>
                      <option>Abril 2025</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Año del Informe</label>
                    <input 
                      type="text" 
                      value="2025" 
                      disabled 
                      className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Número de Contrato</label>
                    <input 
                      type="text" 
                      value={contratoGC}
                      onChange={(e) => setContratoGC(e.target.value)}
                      placeholder="Ej: 2025-001" 
                      className="bg-white border border-gray-300 text-gray-800 rounded-lg h-10 px-3 text-sm focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Datos del Supervisor */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Datos del Supervisor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Nombre del Supervisor Académico</label>
                    <input 
                      type="text" 
                      value={supervisorGC}
                      onChange={(e) => setSupervisorGC(e.target.value)}
                      className="bg-white border border-gray-300 text-gray-800 rounded-lg h-10 px-3 text-sm focus:ring-2 focus:ring-[#39A900]/40 outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Nombre de la Sede</label>
                    <input 
                      type="text" 
                      value="Yamboro" 
                      disabled 
                      className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Datos del Contratista */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Datos del Contratista</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Nombre Completo del Instructor</label>
                    <input 
                      type="text" 
                      value={instructor.nombre} 
                      disabled 
                      className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-gray-500 font-bold">Cédula de Ciudadanía</label>
                    <input 
                      type="text" 
                      value={instructor.cedula} 
                      disabled 
                      className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm"
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          {subTabActive === 2 && (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-sm">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">17 Obligaciones Contractuales a Reportar</span>
                <span className="text-xs text-[#39A900] font-bold bg-[#39A900]/10 px-2 py-0.5 rounded-full border border-[#39A900]/20">Formato GTH-F-062</span>
              </div>
              
              <div className="space-y-3">
                {las17Obligaciones.map((ob, idx) => {
                  const num = idx + 1;
                  return (
                    <div key={num} className="bg-white border border-gray-200 shadow-sm rounded-lg p-4 space-y-3">
                      <div className="flex gap-3">
                        <span className="bg-[#39A900]/10 border border-[#39A900]/20 text-[#39A900] text-xs font-extrabold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                          {num}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-gray-800 mb-2">{ob}</p>
                          <div className="flex flex-col gap-1">
                            <label className="text-xs text-gray-500 font-bold">Acciones Realizadas</label>
                            <textarea 
                              rows={2} 
                              value={obligacionesAcciones[num] || ''}
                              onChange={(e) => handleObligacionChange(num, e.target.value)}
                              placeholder="Describa de forma detallada las acciones y tareas ejecutadas para dar cumplimiento a esta obligación..."
                              className="bg-white border border-gray-300 rounded-lg p-2.5 text-sm text-gray-800 w-full resize-none focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 shadow-sm"
                            />
                          </div>
                          <p className="text-[10px] text-gray-400 mt-1.5 font-bold">Evidencias sugeridas: Anexo Obligación {num} (Pantallazos o carpetas en portafolio)</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {subTabActive === 3 && (
            <div className="space-y-4">
              
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-gray-800">Desplazamientos Registrados en el Periodo</span>
                <button 
                  onClick={handleAddDesplazamiento}
                  className="bg-[#39A900] hover:bg-[#2D8600] text-white text-xs h-9 px-3 rounded-lg font-bold transition-colors shadow-sm"
                >
                  + Agregar Desplazamiento
                </button>
              </div>

              {desplazamientos.length === 0 ? (
                <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 text-center text-gray-500">
                  No se han registrado desplazamientos de comisiones para este mes.
                </div>
              ) : (
                <div className="space-y-3">
                  {desplazamientos.map((d, index) => (
                    <div key={d.id} className="bg-white border border-gray-200 shadow-sm rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-1.5">
                        <span className="text-xs font-bold text-[#39A900] uppercase tracking-wider">Desplazamiento {index + 1}</span>
                        <button 
                          onClick={() => handleRemoveDesplazamiento(d.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors"
                          title="Eliminar desplazamiento"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs text-gray-500 font-bold">No. Orden de Viaje</label>
                          <input 
                            type="text" 
                            value={d.orden}
                            onChange={(e) => handleUpdateDesplazamiento(d.id, 'orden', e.target.value)}
                            placeholder="Ej: OV-2025-045" 
                            className="bg-white border border-gray-300 text-gray-800 rounded-lg h-9 px-3 text-xs focus:ring-2 focus:ring-[#39A900]/40 outline-none shadow-sm"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-xs text-gray-500 font-bold">Lugar del Desplazamiento</label>
                          <input 
                            type="text" 
                            value={d.destino}
                            onChange={(e) => handleUpdateDesplazamiento(d.id, 'destino', e.target.value)}
                            placeholder="Ciudad / Sede de destino" 
                            className="bg-white border border-gray-300 text-gray-800 rounded-lg h-9 px-3 text-xs focus:ring-2 focus:ring-[#39A900]/40 outline-none shadow-sm"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-xs text-gray-500 font-bold">Fecha Inicial</label>
                          <input 
                            type="date" 
                            value={d.fechaIni}
                            onChange={(e) => handleUpdateDesplazamiento(d.id, 'fechaIni', e.target.value)}
                            className="bg-white border border-gray-300 text-gray-800 rounded-lg h-9 px-3 text-xs focus:ring-2 focus:ring-[#39A900]/40 outline-none shadow-sm"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-xs text-gray-500 font-bold">Fecha Final</label>
                          <input 
                            type="date" 
                            value={d.fechaFin}
                            onChange={(e) => handleUpdateDesplazamiento(d.id, 'fechaFin', e.target.value)}
                            className="bg-white border border-gray-300 text-gray-800 rounded-lg h-9 px-3 text-xs focus:ring-2 focus:ring-[#39A900]/40 outline-none shadow-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {subTabActive === 4 && (
            <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 space-y-6">
              
              <div className="border-b border-gray-100 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="text-base font-bold text-gray-800">Vista Previa - Informe Mensual GC</h3>
                  <p className="text-xs text-gray-500">Verifique todos los datos antes de exportar el PDF definitivo</p>
                </div>
                <span className="text-xs font-mono bg-[#39A900]/10 text-[#39A900] px-2 py-0.5 rounded-full border border-[#39A900]/30 font-bold">GTH-F-062 V10</span>
              </div>

              {/* Ficha Resumen Datos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div>
                  <p className="text-gray-500 font-bold uppercase">Contratista</p>
                  <p className="text-gray-800 font-medium mt-0.5">{instructor.nombre}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-bold uppercase">Cédula</p>
                  <p className="text-gray-800 font-medium mt-0.5">{instructor.cedula}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-bold uppercase">Sede</p>
                  <p className="text-gray-800 font-medium mt-0.5">Yamboro (Pitalito)</p>
                </div>
                <div>
                  <p className="text-gray-500 font-bold uppercase">Contrato</p>
                  <p className="text-gray-800 font-medium mt-0.5">No. {contratoGC}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-bold uppercase">Supervisor</p>
                  <p className="text-gray-800 font-medium mt-0.5">{supervisorGC}</p>
                </div>
                <div>
                  <p className="text-gray-500 font-bold uppercase">Periodo</p>
                  <p className="text-gray-800 font-medium mt-0.5">{mesGC}</p>
                </div>
              </div>

              {/* Obligaciones Cumplidas Resumen */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Resumen de Obligaciones Reportadas</p>
                <div className="max-h-[220px] overflow-y-auto border border-gray-200 rounded-lg p-3 space-y-3 bg-white shadow-sm">
                  {las17Obligaciones.map((ob, idx) => {
                    const num = idx + 1;
                    const desc = obligacionesAcciones[num] || 'Sin actividad reportada.';
                    return (
                      <div key={num} className="text-xs border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                        <p className="text-gray-800 font-bold">{num}. {ob}</p>
                        <p className="text-gray-600 mt-1 italic leading-relaxed">"{desc}"</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Desplazamientos Resumen */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Desplazamientos Registrados</p>
                <div className="text-xs bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-sm">
                  {desplazamientos.filter(d => d.orden || d.destino).length === 0 ? (
                    <p className="text-gray-500 italic">No se registraron desplazamientos de viaje.</p>
                  ) : (
                    <div className="space-y-2">
                      {desplazamientos.filter(d => d.orden || d.destino).map((d, index) => (
                        <div key={d.id} className="flex justify-between items-center text-gray-700">
                          <span>{index + 1}. Orden <strong className="text-gray-800 font-bold">{d.orden || '—'}</strong> con destino a <strong className="text-gray-800 font-bold">{d.destino || '—'}</strong></span>
                          <span className="text-gray-500 font-mono text-[10px]">{d.fechaIni || '—'} a {d.fechaFin || '—'}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-end">
                <button 
                  onClick={handleGenerarPDF}
                  className="bg-[#39A900] hover:bg-[#2D8600] text-white rounded-lg h-10 px-6 font-bold flex items-center gap-2 transition-colors text-sm shadow-md"
                >
                  <Printer size={16} />
                  Generar y Descargar PDF GC
                </button>
              </div>

            </div>
          )}

        </div>
      ) : (
        // ==========================================
        // VISTA PASO 2 (Cargar Informe GF)
        // ==========================================
        <div className="space-y-6">
          
          {/* Card 1: Información del Periodo */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Información del Informe de Gestión Formativa (GF)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-gray-500 font-bold">Mes de Entrega</label>
                <select 
                  value={mesGF}
                  onChange={(e) => setMesGF(e.target.value)}
                  className="bg-white border border-gray-300 text-gray-800 rounded-lg h-10 px-3 text-sm focus:ring-2 focus:ring-[#39A900]/40 outline-none shadow-sm"
                >
                  <option>Febrero 2025</option>
                  <option>Marzo 2025</option>
                  <option>Mayo 2026</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-gray-500 font-bold">Año del Contrato</label>
                <input 
                  type="text" 
                  value={mesGF.includes('2026') ? '2026' : '2025'} 
                  disabled 
                  className="bg-gray-50 border border-gray-200 text-gray-500 rounded-lg h-10 px-3 cursor-not-allowed text-sm"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-gray-500 font-bold">Número de Contrato</label>
                <input 
                  type="text" 
                  value={contratoGF}
                  onChange={(e) => setContratoGF(e.target.value)}
                  placeholder="Ej: 2025-001"
                  className="bg-white border border-gray-300 text-gray-800 rounded-lg h-10 px-3 text-sm focus:ring-2 focus:ring-[#39A900]/40 outline-none shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Carpeta y Carga de Archivos */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Carpeta del Informe GF</h3>

            {!carpetaCreada ? (
              <div className="text-center py-12">
                <FolderOpen size={40} className="text-[#39A900] mx-auto mb-3 stroke-[1.5]" />
                <p className="text-sm text-gray-500 mb-4">No hay carpeta del drive creada para este mes todavía</p>
                <button 
                  onClick={handleCrearCarpeta}
                  className="bg-[#39A900] hover:bg-[#2D8600] text-white px-4 h-10 rounded-lg text-sm font-bold transition-colors flex items-center gap-1.5 mx-auto shadow-md"
                >
                  <Folder size={16} />
                  Crear Carpeta Mensual
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Info Carpeta Creada */}
                <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2.5">
                    <Folder size={24} className="text-blue-500 fill-blue-500/20" />
                    <div>
                      <p className="text-sm font-bold text-blue-900">GF - {mesGF}</p>
                      <p className="text-xs text-blue-700">
                        {pdfCargado ? '1 archivo cargado' : 'Vacío - Esperando carga de PDF'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-extrabold text-blue-700 px-2 py-0.5 bg-white border border-blue-200 rounded-full shadow-sm">
                    Unidad Sincronizada
                  </span>
                </div>

                {/* Dropzone ficticio */}
                <div 
                  onClick={handleSeleccionarPDF}
                  className="border-2 border-dashed border-gray-300 hover:border-[#39A900]/60 rounded-lg p-8 text-center cursor-pointer transition-all-300 bg-gray-50 hover:bg-[#39A900]/5"
                >
                  <Upload size={28} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-gray-700">Sube aquí tu Informe GF en formato PDF</p>
                  <p className="text-xs text-gray-500 mb-4 mt-0.5">Solo archivos PDF firmados · Máximo 50MB</p>
                  <button 
                    type="button"
                    className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 px-4 h-8 rounded-lg text-xs font-bold transition-colors shadow-sm"
                  >
                    Seleccionar PDF
                  </button>
                </div>

                {/* Archivo cargado */}
                {pdfCargado && (
                  <div className="bg-[#39A900]/10 border border-[#39A900]/30 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-[#39A900]" />
                      <span className="text-xs text-gray-800 font-bold font-mono">{pdfName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-[#39A900]" />
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setPdfCargado(false);
                          setPdfName('');
                          onShowToast('PDF eliminado');
                        }}
                        className="text-xs text-red-500 hover:text-red-700 font-bold hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                )}

                {/* Botones de Envío */}
                <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
                  <button 
                    onClick={handleGuardarBorrador}
                    className="border border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:text-gray-800 hover:bg-gray-50 rounded-lg h-10 px-4 text-sm font-bold transition-colors shadow-sm"
                  >
                    Guardar Borrador
                  </button>
                  <button 
                    onClick={handleEnviarInformeGF}
                    className="bg-[#39A900] hover:bg-[#2D8600] text-white rounded-lg h-10 px-5 text-sm font-bold flex items-center gap-1.5 transition-all duration-200 shadow-md"
                  >
                    <Upload size={14} />
                    Enviar Informe GF a Coordinación
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
