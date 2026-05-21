import React, { useState } from 'react';
import { ClipboardCheck, Search, CheckCircle, AlertTriangle, BookOpen, Clock } from 'lucide-react';
import { Informe, Notificacion, mockInstructores } from '../../types';
import { StatusBadge, Modal } from '../common';

interface CoordinadorRevisarProps {
  informes: Informe[];
  notificaciones: Notificacion[];
  onUpdateInformes: (updated: Informe[]) => void;
  onUpdateNotificaciones: (updated: Notificacion[]) => void;
  onShowToast: (msg: string) => void;
}

type TabType = 'En Revision' | 'Aprobado' | 'Requiere Correcciones';

export default function CoordinadorRevisar({
  informes,
  notificaciones,
  onUpdateInformes,
  onUpdateNotificaciones,
  onShowToast,
}: CoordinadorRevisarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('En Revision');
  const [searchQuery, setSearchQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState('todos');

  const [isAprobarModalOpen, setIsAprobarModalOpen] = useState(false);
  const [selectedInformeId, setSelectedInformeId] = useState<string | null>(null);
  const [observacionAprobar, setObservacionAprobar] = useState('');

  const [isCorreccionModalOpen, setIsCorreccionModalOpen] = useState(false);
  const [observacionCorreccion, setObservacionCorreccion] = useState('');

  const getInstructor = (id: number) => mockInstructores.find(i => i.id === id);

  const countEnRevision = informes.filter(i => i.estado === 'En Revision').length;
  const countAprobados = informes.filter(i => i.estado === 'Aprobado').length;
  const countCorrecciones = informes.filter(i => i.estado === 'Requiere Correcciones').length;

  const filteredInformes = informes.filter(inf => {
    const inst = getInstructor(inf.instructorId);
    const nombre = inst ? inst.nombre.toLowerCase() : '';
    const cedula = inst ? inst.cedula : '';
    const area = inst ? inst.area.toLowerCase() : '';
    const query = searchQuery.toLowerCase();

    const matchesSearch =
      nombre.includes(query) || cedula.includes(query) ||
      area.includes(query) || inf.id.toLowerCase().includes(query);
    const matchesPeriod = periodFilter === 'todos' || inf.mes.toLowerCase().includes(periodFilter);
    const matchesTab = inf.estado === activeTab;

    return matchesSearch && matchesPeriod && matchesTab;
  });

  const handleOpenAprobarModal = (id: string) => {
    setSelectedInformeId(id);
    setObservacionAprobar('');
    setIsAprobarModalOpen(true);
  };

  const handleConfirmarAprobacion = () => {
    if (!selectedInformeId) return;
    const updated = informes.map(inf =>
      inf.id === selectedInformeId
        ? { ...inf, estado: 'Aprobado' as const, observacion: observacionAprobar || 'Informe completo y bien documentado. Excelente trabajo.', fechaRevision: new Date().toLocaleDateString('es-CO'), revisadoPor: 'Ana María López' }
        : inf
    );
    onUpdateInformes(updated);

    // Agregar notificación al instructor
    const inf = informes.find(i => i.id === selectedInformeId);
    if (inf) {
      const nuevaNotif: Notificacion = {
        id: Date.now(),
        tipo: 'aprobado',
        titulo: `Informe Aprobado - ${inf.mes}`,
        descripcion: `Tu informe de ${inf.mes} fue aprobado por la coordinadora.`,
        fecha: 'Ahora',
        leida: false,
        informeId: selectedInformeId,
      };
      onUpdateNotificaciones([nuevaNotif, ...notificaciones]);
    }

    setIsAprobarModalOpen(false);
    setSelectedInformeId(null);
    onShowToast('✅ Informe aprobado y validado para pago.');
  };

  const handleOpenCorreccionModal = (id: string) => {
    setSelectedInformeId(id);
    setObservacionCorreccion('');
    setIsCorreccionModalOpen(true);
  };

  const handleConfirmarCorreccion = () => {
    if (!observacionCorreccion.trim()) {
      onShowToast('Debes detallar qué correcciones se requieren.');
      return;
    }
    if (!selectedInformeId) return;
    const updated = informes.map(inf =>
      inf.id === selectedInformeId
        ? { ...inf, estado: 'Requiere Correcciones' as const, observacion: observacionCorreccion }
        : inf
    );
    onUpdateInformes(updated);

    const inf = informes.find(i => i.id === selectedInformeId);
    if (inf) {
      const nuevaNotif: Notificacion = {
        id: Date.now(),
        tipo: 'correccion',
        titulo: `Correcciones Solicitadas - ${inf.mes}`,
        descripcion: observacionCorreccion,
        fecha: 'Ahora',
        leida: false,
        informeId: selectedInformeId,
      };
      onUpdateNotificaciones([nuevaNotif, ...notificaciones]);
    }

    setIsCorreccionModalOpen(false);
    setSelectedInformeId(null);
    onShowToast('⚠️ Solicitud de corrección enviada al instructor.');
  };

  const selectedInformeObj = informes.find(i => i.id === selectedInformeId);
  const selectedInstructorObj = selectedInformeObj ? getInstructor(selectedInformeObj.instructorId) : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Revisar Informes</h2>
        <p className="text-sm text-gray-500">Evalúa, aprueba o solicita correcciones a las entregas mensuales de tu unidad académica</p>
      </div>

      {/* Contadores */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-blue-600">{countEnRevision}</p>
          <p className="text-xs text-gray-500 font-semibold mt-1">En Revisión</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-[#39A900]">{countAprobados}</p>
          <p className="text-xs text-gray-500 font-semibold mt-1">Aprobados</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-orange-500">{countCorrecciones}</p>
          <p className="text-xs text-gray-500 font-semibold mt-1">Correcciones</p>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por instructor, cédula, área o ID..."
            className="w-full bg-white border border-gray-300 text-gray-800 rounded-lg h-10 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 focus:border-[#39A900] placeholder:text-gray-400"
          />
        </div>
        <select
          value={periodFilter}
          onChange={(e) => setPeriodFilter(e.target.value)}
          className="bg-white border border-gray-300 text-gray-700 rounded-lg h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 focus:border-[#39A900] sm:w-[180px]"
        >
          <option value="todos">Todos los periodos</option>
          <option value="enero">Enero 2025</option>
          <option value="febrero">Febrero 2025</option>
          <option value="diciembre">Diciembre 2024</option>
          <option value="noviembre">Noviembre 2024</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-gray-100 border border-gray-200 rounded-lg w-fit">
        {(['En Revision', 'Aprobado', 'Requiere Correcciones'] as TabType[]).map((tab) => {
          const labels: Record<TabType, string> = {
            'En Revision': `En Revisión (${countEnRevision})`,
            'Aprobado': `Aprobados (${countAprobados})`,
            'Requiere Correcciones': `Correcciones (${countCorrecciones})`,
          };
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                activeTab === tab
                  ? 'bg-[#39A900] text-white shadow'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {labels[tab]}
            </button>
          );
        })}
      </div>

      {/* Listado */}
      {filteredInformes.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-400 shadow-sm">
          No hay informes en esta categoría que coincidan con la búsqueda.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredInformes.map((inf) => {
            const inst = getInstructor(inf.instructorId);
            return (
              <div key={inf.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#39A900]/40 hover:shadow-md transition-all shadow-sm">

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800">{inst?.nombre || 'Instructor Desconocido'}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Cédula: {inst?.cedula} · Área: {inst?.area}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <StatusBadge estado={inf.estado} />
                    {inf.diasEspera && inf.estado === 'En Revision' && (
                      <span className="bg-orange-100 text-orange-600 border border-orange-200 text-[10px] px-2 py-0.5 rounded-full font-semibold flex items-center gap-0.5">
                        <Clock size={10} />
                        {inf.diasEspera} días
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                  <div>
                    <span className="text-gray-400 font-bold block uppercase text-[10px]">ID</span>
                    <span className="text-gray-700 font-mono font-medium mt-0.5 block">{inf.id}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase text-[10px]">Período</span>
                    <span className="text-gray-700 font-medium mt-0.5 block">{inf.mes}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 font-bold block uppercase text-[10px]">Entrega</span>
                    <span className="text-gray-700 font-medium mt-0.5 block">{inf.fechaEntrega}</span>
                  </div>
                </div>

                {inf.observacion && (
                  <div className="bg-amber-50 border border-amber-200 rounded p-2.5 mb-4 text-xs text-amber-700 italic">
                    "{inf.observacion}"
                  </div>
                )}

                <div className="flex gap-2 justify-end border-t border-gray-100 pt-3">
                  <button
                    onClick={() => onShowToast(`Abriendo visor PDF del informe ${inf.id}`)}
                    className="border border-gray-300 text-gray-600 hover:border-gray-400 hover:text-gray-800 text-xs h-9 px-3 rounded-lg font-medium flex items-center gap-1 transition-colors bg-white"
                  >
                    <BookOpen size={12} />
                    Ver Informe
                  </button>

                  {inf.estado === 'En Revision' && (
                    <>
                      <button
                        onClick={() => handleOpenCorreccionModal(inf.id)}
                        className="border border-orange-400 text-orange-500 hover:bg-orange-50 text-xs h-9 px-3 rounded-lg font-medium flex items-center gap-1 transition-colors bg-white"
                      >
                        <AlertTriangle size={12} />
                        Solicitar Corrección
                      </button>
                      <button
                        onClick={() => handleOpenAprobarModal(inf.id)}
                        className="bg-[#39A900] hover:bg-[#2D8600] text-white text-xs h-9 px-4 rounded-lg font-bold flex items-center gap-1 transition-colors"
                      >
                        <CheckCircle size={12} />
                        Aprobar Informe
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL APROBAR */}
      <Modal isOpen={isAprobarModalOpen} onClose={() => setIsAprobarModalOpen(false)} title="Aprobar Informe Mensual">
        <div className="space-y-4">
          <div>
            <p className="text-xs text-gray-400">Informe seleccionado:</p>
            <p className="text-sm font-semibold text-gray-800 mt-0.5">{selectedInstructorObj?.nombre || '...'}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Periodo: {selectedInformeObj?.mes} · ID: {selectedInformeId}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-gray-500 font-medium">Observaciones (Opcional)</label>
            <textarea
              rows={3}
              value={observacionAprobar}
              onChange={(e) => setObservacionAprobar(e.target.value)}
              placeholder="Ej: Excelente cumplimiento pedagógico."
              className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 focus:border-[#39A900] resize-none"
            />
          </div>
          <div className="flex gap-2 justify-end pt-2 border-t border-gray-200">
            <button onClick={() => setIsAprobarModalOpen(false)} className="border border-gray-300 text-gray-500 hover:text-gray-700 text-xs h-8 px-3 rounded font-medium bg-white">Cancelar</button>
            <button onClick={handleConfirmarAprobacion} className="bg-[#39A900] hover:bg-[#2D8600] text-white text-xs h-8 px-4 rounded font-bold">Aprobar Definitivo</button>
          </div>
        </div>
      </Modal>

      {/* MODAL CORRECCIONES */}
      <Modal isOpen={isCorreccionModalOpen} onClose={() => setIsCorreccionModalOpen(false)} title="Solicitar Correcciones de Informe">
        <div className="space-y-4">
          <div>
            <p className="text-xs text-gray-400">Informe seleccionado:</p>
            <p className="text-sm font-semibold text-orange-500 mt-0.5">{selectedInstructorObj?.nombre || ''}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Periodo: {selectedInformeObj?.mes} · ID: {selectedInformeId}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-gray-500 font-semibold">Detalle de Correcciones *</label>
            <textarea
              rows={4}
              value={observacionCorreccion}
              onChange={(e) => setObservacionCorreccion(e.target.value)}
              placeholder="Describa qué obligaciones o anexos requieren corrección..."
              className="bg-gray-50 border border-gray-300 text-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#39A900]/40 focus:border-[#39A900] resize-none"
            />
          </div>
          <div className="flex gap-2 justify-end pt-2 border-t border-gray-200">
            <button onClick={() => setIsCorreccionModalOpen(false)} className="border border-gray-300 text-gray-500 hover:text-gray-700 text-xs h-8 px-3 rounded font-medium bg-white">Cancelar</button>
            <button onClick={handleConfirmarCorreccion} className="bg-orange-500 hover:bg-orange-600 text-white text-xs h-8 px-4 rounded font-bold">Solicitar Corrección</button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
