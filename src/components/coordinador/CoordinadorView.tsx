import React, { useState } from 'react';
import { 
  Layers, LayoutDashboard, FileCheck, Users, FileText, Calendar, 
  FileSpreadsheet, User, Moon, LogOut, Menu, X 
} from 'lucide-react';
import { Instructor, Informe, Notificacion } from '../../types';

// Importar sub-pantallas
import CoordinadorDashboard from './CoordinadorDashboard';
import CoordinadorRevisar from './CoordinadorRevisar';
import CoordinadorInstructores from './CoordinadorInstructores';
import CoordinadorGestionPlantilla from './CoordinadorGestionPlantilla';
import CoordinadorHistorial from './CoordinadorHistorial';
import CoordinadorExportar from './CoordinadorExportar';
import CoordinadorMiCuenta from './CoordinadorMiCuenta';

interface CoordinadorViewProps {
  informes: Informe[];
  instructores: Instructor[];
  notificaciones: Notificacion[];
  onUpdateInformes: (updated: Informe[]) => void;
  onUpdateInstructores: (updated: Instructor[]) => void;
  onUpdateNotificaciones: (updated: Notificacion[]) => void;
  onLogout: () => void;
  onShowToast: (msg: string) => void;
}

type TabType = 'dashboard' | 'revisar' | 'instructores' | 'plantilla' | 'historial' | 'exportar' | 'cuenta';

export default function CoordinadorView({
  informes,
  instructores,
  notificaciones,
  onUpdateInformes,
  onUpdateInstructores,
  onUpdateNotificaciones,
  onLogout,
  onShowToast,
}: CoordinadorViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  // Estado para el menú responsivo móvil
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Estado ficticio para el switch de tema oscuro
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Filtrar cuántos informes requieren atención en revisión
  const countPorRevisar = informes.filter(i => i.estado === 'En Revision').length;

  const handleUpdateInformes = (updatedInformes: Informe[]) => {
    onUpdateInformes(updatedInformes);
  };

  const handleActualizarInstructorEstado = (id: number, nuevoEstado: Instructor['estado']) => {
    const updated = instructores.map(inst => inst.id === id ? { ...inst, estado: nuevoEstado } : inst);
    onUpdateInstructores(updated);
  };

  const handleUpdateNotificaciones = (updatedNotif: Notificacion[]) => {
    onUpdateNotificaciones(updatedNotif);
  };

  // Renderizador dinámico de contenidos
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <CoordinadorDashboard 
            informes={informes} 
            onNavigate={(tab) => setActiveTab(tab as TabType)}
          />
        );
      case 'revisar':
        return (
          <CoordinadorRevisar 
            informes={informes}
            notificaciones={notificaciones}
            onUpdateInformes={handleUpdateInformes}
            onUpdateNotificaciones={handleUpdateNotificaciones}
            onShowToast={onShowToast}
          />
        );
      case 'instructores':
        return (
          <CoordinadorInstructores 
            instructores={instructores}
            onActualizarInstructorEstado={handleActualizarInstructorEstado}
            onShowToast={onShowToast}
          />
        );
      case 'plantilla':
        return (
          <CoordinadorGestionPlantilla 
            onShowToast={onShowToast}
          />
        );
      case 'historial':
        return (
          <CoordinadorHistorial 
            informes={informes}
            onShowToast={onShowToast}
          />
        );
      case 'exportar':
        return (
          <CoordinadorExportar 
            onShowToast={onShowToast}
          />
        );
      case 'cuenta':
        return (
          <CoordinadorMiCuenta 
            onShowToast={onShowToast}
          />
        );
      default:
        return <div className="text-white">Página no encontrada</div>;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'revisar', label: 'Revisar Informes', icon: FileCheck, badge: countPorRevisar },
    { id: 'instructores', label: 'Instructores', icon: Users },
    { id: 'plantilla', label: 'Plantillas GC', icon: FileText },
    { id: 'historial', label: 'Historial', icon: Calendar },
    { id: 'exportar', label: 'Exportar Reporte', icon: FileSpreadsheet },
    { id: 'cuenta', label: 'Mi Cuenta', icon: User },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-800 select-none">
      
      {/* Botón hamburguesa móvil */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 bg-white hover:bg-gray-100 p-2 rounded-lg border border-gray-200 shadow"
        aria-label="Abrir menú"
      >
        <Menu size={20} className="text-gray-700" />
      </button>

      {/* Overlay móvil */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 z-40"
        />
      )}

      {/* SIDEBAR */}
      <aside className={`w-[220px] flex-shrink-0 bg-white border-r border-gray-200 flex flex-col z-50 transition-transform duration-300 fixed md:static h-full shadow-sm ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        
        {/* Header Sidebar */}
        <div className="px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#39A900] rounded-lg p-1.5 text-white flex-shrink-0">
              <Layers size={16} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#39A900] leading-tight">SITMI</p>
              <p className="text-[10px] text-gray-500 leading-none mt-0.5">Portal Coordinador</p>
            </div>
          </div>
          {/* Botón X de cierre solo en móvil */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-gray-500 hover:text-gray-800 p-1 rounded"
          >
            <X size={16} />
          </button>
        </div>

        {/* Separador */}
        <div className="border-t border-gray-100 mx-4" />

        {/* Navegación */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id as TabType);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border-0 ${
                  isActive
                    ? 'bg-[#39A900]/10 text-[#39A900]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 bg-transparent'
                }`}
              >
                <Icon size={16} className="flex-shrink-0" />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="bg-[#39A900] text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 ml-auto">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className="px-3 py-4 border-t border-gray-100 flex flex-col gap-1">
          {/* Toggle Tema Oscuro */}
          <div className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-400">
            <div className="flex items-center gap-2.5">
              <Moon size={16} />
              <span>Tema Oscuro</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={isDarkMode} 
                onChange={() => {
                  setIsDarkMode(!isDarkMode);
                  onShowToast(`Tema ${!isDarkMode ? 'Oscuro' : 'Claro'} activado (simulación)`);
                }}
                className="sr-only peer" 
              />
              <div className="w-8 h-4.5 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:height-3.5 after:w-3.5 after:transition-all peer-checked:bg-[#39A900]"></div>
            </label>
          </div>

          {/* Cerrar Sesión */}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 hover:text-red-600 bg-transparent border-0 transition-colors"
          >
            <LogOut size={16} className="flex-shrink-0" />
            <span>Cerrar Sesión</span>
          </button>
        </div>

      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50 pt-16 md:pt-8">
        {renderContent()}
      </main>

    </div>
  );
}
