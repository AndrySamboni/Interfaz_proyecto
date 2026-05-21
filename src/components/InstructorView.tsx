import React, { useState } from 'react';
import { 
  Layers, LayoutDashboard, Upload, FileText, TrendingUp, Clock, 
  Download, Bell, User, Moon, LogOut, Menu, X, Sun 
} from 'lucide-react';
import { Instructor, Informe, Notificacion } from '../types';

// Importar sub-pantallas
import InstructorDashboard from './instructor/InstructorDashboard';
import InstructorCargarInforme from './instructor/InstructorCargarInforme';
import InstructorMisInformes from './instructor/InstructorMisInformes';
import InstructorCumplimiento from './instructor/InstructorCumplimiento';
import InstructorHistorial from './instructor/InstructorHistorial';
import InstructorPlantillas from './instructor/InstructorPlantillas';
import InstructorNotificaciones from './instructor/InstructorNotificaciones';
import InstructorMiCuenta from './instructor/InstructorMiCuenta';

interface InstructorViewProps {
  instructor: Instructor;
  informes: Informe[];
  notificaciones: Notificacion[];
  onUpdateInstructor: (updated: Instructor) => void;
  onUpdateInformes: (updated: Informe[]) => void;
  onUpdateNotificaciones: (updated: Notificacion[]) => void;
  onLogout: () => void;
  onShowToast: (msg: string) => void;
}

type TabType = 'dashboard' | 'cargar' | 'informes' | 'cumplimiento' | 'historial' | 'plantillas' | 'notificaciones' | 'cuenta';

export default function InstructorView({
  instructor,
  informes,
  notificaciones,
  onUpdateInstructor,
  onUpdateInformes,
  onUpdateNotificaciones,
  onLogout,
  onShowToast,
}: InstructorViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  // Estado para el menú responsivo móvil
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Estado ficticio para el switch de tema (ahora tema claro por defecto)
  const [isDarkMode, setIsDarkMode] = useState(false);

  const countNuevasNotif = notificaciones.filter(n => !n.leida).length;

  // Manejo de notificaciones
  const handleMarcarLeida = (id: number) => {
    const updated = notificaciones.map(n => n.id === id ? { ...n, leida: true } : n);
    onUpdateNotificaciones(updated);
  };

  const handleEliminarNotificacion = (id: number) => {
    const updated = notificaciones.filter(n => n.id !== id);
    onUpdateNotificaciones(updated);
  };

  const handleMarcarTodasLeidas = () => {
    const updated = notificaciones.map(n => ({ ...n, leida: true }));
    onUpdateNotificaciones(updated);
  };

  const handleVerInformeDesdeNotif = (informeId: string) => {
    setActiveTab('informes');
  };

  const handleCargarNuevoInforme = (nuevoInforme: Informe) => {
    onUpdateInformes([nuevoInforme, ...informes]);
  };

  const handleCargarCorreccion = (informeId: string) => {
    // Abrir la pestaña de carga e iniciar el flujo
    setActiveTab('cargar');
    onShowToast(`Abriendo editor de correcciones para el informe ${informeId}`);
  };

  // Renderizador dinámico de contenidos
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <InstructorDashboard 
            instructor={instructor} 
            informes={informes} 
            notificaciones={notificaciones}
            onNavigate={(tab) => setActiveTab(tab as TabType)}
            onVerCorreccion={handleCargarCorreccion}
          />
        );
      case 'cargar':
        return (
          <InstructorCargarInforme 
            instructor={instructor} 
            onCargarInforme={handleCargarNuevoInforme}
            onShowToast={onShowToast}
            onNavigate={(tab) => setActiveTab(tab as TabType)}
          />
        );
      case 'informes':
        return (
          <InstructorMisInformes 
            informes={informes.filter(inf => inf.instructorId === instructor.id)} 
            onCargarCorreccion={handleCargarCorreccion}
            onShowToast={onShowToast}
          />
        );
      case 'cumplimiento':
        return (
          <InstructorCumplimiento 
            informes={informes.filter(inf => inf.instructorId === instructor.id)} 
          />
        );
      case 'historial':
        return (
          <InstructorHistorial 
            informes={informes.filter(inf => inf.instructorId === instructor.id)} 
            onShowToast={onShowToast}
          />
        );
      case 'plantillas':
        return (
          <InstructorPlantillas 
            onShowToast={onShowToast} 
          />
        );
      case 'notificaciones':
        return (
          <InstructorNotificaciones 
            notificaciones={notificaciones}
            onMarcarLeida={handleMarcarLeida}
            onEliminarNotificacion={handleEliminarNotificacion}
            onMarcarTodasLeidas={handleMarcarTodasLeidas}
            onVerInforme={handleVerInformeDesdeNotif}
            onShowToast={onShowToast}
          />
        );
      case 'cuenta':
        return (
          <InstructorMiCuenta 
            instructor={instructor} 
            onUpdateInstructor={onUpdateInstructor} 
            onShowToast={onShowToast}
          />
        );
      default:
        return <div className="text-gray-800">Página no encontrada</div>;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'cargar', label: 'Cargar Informe', icon: Upload },
    { id: 'informes', label: 'Mis Informes', icon: FileText },
    { id: 'cumplimiento', label: 'Mi Cumplimiento', icon: TrendingUp },
    { id: 'historial', label: 'Historial', icon: Clock },
    { id: 'plantillas', label: 'Plantillas', icon: Download },
    { id: 'notificaciones', label: 'Notificaciones', icon: Bell, badge: countNuevasNotif },
    { id: 'cuenta', label: 'Mi Cuenta', icon: User },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-800 select-none">
      
      {/* Botón hamburguesa móvil */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 bg-white hover:bg-gray-100 p-2 rounded-lg border border-gray-200 shadow-sm text-gray-700"
        aria-label="Abrir menú"
      >
        <Menu size={20} />
      </button>

      {/* Overlay móvil */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="md:hidden fixed inset-0 bg-gray-900/60 z-40"
        />
      )}

      {/* SIDEBAR (Desktop y Móvil deslizable) */}
      <aside className={`w-[220px] flex-shrink-0 bg-white border-r border-gray-200 shadow-sm flex flex-col z-50 transition-transform duration-300 fixed md:static h-full ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        
        {/* Header Sidebar */}
        <div className="px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#39A900] rounded-lg p-1.5 text-white flex-shrink-0 shadow-sm">
              <Layers size={16} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-800 leading-tight">CGDSS Yamboro</p>
              <p className="text-[10px] text-gray-500 font-medium leading-none mt-0.5">Portal Instructor</p>
            </div>
          </div>
          {/* Botón X de cierre solo en móvil */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"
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
                  setIsMobileMenuOpen(false); // cerrar en móvil al navegar
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border-0 ${
                  isActive
                    ? 'bg-[#39A900]/10 text-[#39A900]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 bg-transparent'
                }`}
              >
                <Icon size={18} className="flex-shrink-0" />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="bg-red-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 ml-auto shadow-sm">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className="px-3 py-4 border-t border-gray-100 flex flex-col gap-1">
          {/* Toggle Tema */}
          <div className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-600">
            <div className="flex items-center gap-2.5">
              {isDarkMode ? <Moon size={16} /> : <Sun size={16} />}
              <span>Tema {isDarkMode ? 'Oscuro' : 'Claro'}</span>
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
              <div className="w-8 h-4.5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-[#39A900]"></div>
            </label>
          </div>

          {/* Cerrar Sesión */}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 bg-transparent border-0 transition-colors"
          >
            <LogOut size={18} className="flex-shrink-0" />
            <span>Cerrar Sesión</span>
          </button>
        </div>

      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50 pt-16 md:pt-8">
        {renderContent()}
      </main>

    </div>
  );
}
