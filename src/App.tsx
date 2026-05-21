import React, { useState } from 'react';
import { 
  Instructor, Informe, Notificacion, 
  mockInstructores, mockInformes, mockNotificaciones 
} from './types';
import LoginPage from './components/LoginPage';
import RecuperarContrasena from './components/RecuperarContrasena';
import InstructorView from './components/InstructorView';
import CoordinadorView from './components/coordinador/CoordinadorView';
import { Toast } from './components/common';

export default function App() {
  // Estados principales de Navegación y Sesión
  const [session, setSession] = useState<{
    role: 'instructor' | 'coordinador' | null;
    email: string | null;
    vista: 'login' | 'recuperar' | 'portal';
  }>({
    role: null,
    email: null,
    vista: 'login'
  });

  // Base de datos en memoria reactiva
  const [instructores, setInstructores] = useState<Instructor[]>(mockInstructores);
  const [informes, setInformes] = useState<Informe[]>(mockInformes);
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>(mockNotificaciones);

  // Instructor actualmente autenticado
  const [instructorActual, setInstructorActual] = useState<Instructor>(mockInstructores[0]);

  // Estado para notificaciones Toast globales
  const [toast, setToast] = useState<{ mensaje: string; visible: boolean }>({
    mensaje: '',
    visible: false
  });

  const showToast = (mensaje: string) => {
    setToast({ mensaje, visible: true });
  };

  const handleLoginSuccess = (email: string, role: 'instructor' | 'coordinador') => {
    if (role === 'instructor') {
      // Buscar si el instructor existe en mock de datos, sino usar el primero por defecto
      const encontrado = instructores.find(i => i.email.toLowerCase() === email.toLowerCase());
      if (encontrado) {
        setInstructorActual(encontrado);
      } else {
        // Instructor de prueba dinámico
        const nuevoInstructor: Instructor = {
          id: instructores.length + 1,
          nombre: email.split('@')[0].replace('.', ' ').toUpperCase(),
          cedula: "1099888777",
          email: email,
          telefono: "+57 300 000 0000",
          area: "Desarrollo de Software",
          fechaIngreso: "01 Feb 2025",
          estado: "Activo",
          totalInformes: 0,
          tasaAprobacion: 100
        };
        setInstructores(prev => [...prev, nuevoInstructor]);
        setInstructorActual(nuevoInstructor);
      }
    }
    
    setSession({
      role,
      email,
      vista: 'portal'
    });
  };

  const handleLogout = () => {
    setSession({
      role: null,
      email: null,
      vista: 'login'
    });
    showToast("Sesión cerrada exitosamente");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans antialiased">
      
      {/* Ruteador de vistas en memoria */}
      {session.vista === 'login' && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onNavigateToForgotPassword={() => setSession(prev => ({ ...prev, vista: 'recuperar' }))}
          onShowToast={showToast}
        />
      )}

      {session.vista === 'recuperar' && (
        <RecuperarContrasena
          onNavigateToLogin={() => setSession(prev => ({ ...prev, vista: 'login' }))}
          onShowToast={showToast}
        />
      )}

      {session.vista === 'portal' && session.role === 'instructor' && (
        <InstructorView
          instructor={instructorActual}
          informes={informes}
          notificaciones={notificaciones}
          onUpdateInstructor={(updated) => {
            setInstructorActual(updated);
            setInstructores(prev => prev.map(i => i.id === updated.id ? updated : i));
          }}
          onUpdateInformes={setInformes}
          onUpdateNotificaciones={setNotificaciones}
          onLogout={handleLogout}
          onShowToast={showToast}
        />
      )}

      {session.vista === 'portal' && session.role === 'coordinador' && (
        <CoordinadorView
          informes={informes}
          instructores={instructores}
          notificaciones={notificaciones}
          onUpdateInformes={setInformes}
          onUpdateInstructores={setInstructores}
          onUpdateNotificaciones={setNotificaciones}
          onLogout={handleLogout}
          onShowToast={showToast}
        />
      )}

      {/* Toast global */}
      {toast.visible && (
        <Toast 
          mensaje={toast.mensaje} 
          onClose={() => setToast(prev => ({ ...prev, visible: false }))} 
        />
      )}

    </div>
  );
}
