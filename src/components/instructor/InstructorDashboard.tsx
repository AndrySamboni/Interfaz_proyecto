import React, { useState, useEffect } from 'react';
import { Upload, FileText, Bell, AlertCircle, Timer } from 'lucide-react';
import { Instructor, Informe, Notificacion } from '../../types';
import { ProgressBar } from '../common';

interface InstructorDashboardProps {
  instructor: Instructor;
  informes: Informe[];
  notificaciones: Notificacion[];
  onNavigate: (tab: string) => void;
  onVerCorreccion: (informeId: string) => void;
}

export default function InstructorDashboard({
  instructor,
  informes,
  notificaciones,
  onNavigate,
  onVerCorreccion,
}: InstructorDashboardProps) {
  // Buscar informes que requieran corrección
  const informesAcorregir = informes.filter(inf => inf.estado === "Requiere Correcciones");
  const countNuevasNotif = notificaciones.filter(n => !n.leida).length;

  // Temporizador para el 15 de Febrero de 2025
  const [timeLeft, setTimeLeft] = useState({ dias: '00', horas: '00', minutos: '00' });

  useEffect(() => {
    const targetDate = new Date('2025-02-15T23:59:59').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ dias: '00', horas: '00', minutos: '00' });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      setTimeLeft({
        dias: String(d).padStart(2, '0'),
        horas: String(h).padStart(2, '0'),
        minutos: String(m).padStart(2, '0'),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000); // Actualiza cada minuto
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* 1. Banners de alerta si aplican */}
      {informesAcorregir.map((inf) => (
        <div 
          key={inf.id} 
          className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 flex items-center justify-between shadow-sm"
        >
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="text-orange-500 flex-shrink-0" />
            <span className="text-sm text-orange-800">
              Tienes 1 informe de <strong className="font-bold">{inf.mes}</strong> que requiere correcciones académicas
            </span>
          </div>
          <button 
            onClick={() => onVerCorreccion(inf.id)}
            className="text-xs text-orange-600 hover:text-orange-800 font-bold underline flex-shrink-0"
          >
            Ver ahora →
          </button>
        </div>
      ))}

      {/* 2. Header de bienvenida */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Bienvenido/a, {instructor.nombre}
        </h2>
        <p className="text-sm text-gray-500">
          Aquí tienes un resumen de tu actividad en el sistema
        </p>
      </div>

      {/* 3. Fila superior de Accesos Rápidos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        
        {/* Tarjeta 1 */}
        <div 
          onClick={() => onNavigate('cargar')}
          className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 hover:border-[#39A900]/50 hover:shadow-md cursor-pointer transition-all-300 flex items-center gap-3"
        >
          <div className="bg-[#39A900]/10 rounded-lg p-3 text-[#39A900] flex-shrink-0">
            <Upload size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">Cargar Informe</p>
            <p className="text-xs text-gray-500 mt-0.5">Sube tu informe mensual</p>
          </div>
        </div>

        {/* Tarjeta 2 */}
        <div 
          onClick={() => onNavigate('informes')}
          className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 hover:border-[#39A900]/50 hover:shadow-md cursor-pointer transition-all-300 flex items-center gap-3"
        >
          <div className="bg-blue-50 rounded-lg p-3 text-blue-600 flex-shrink-0">
            <FileText size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">Mis Informes</p>
            <p className="text-xs text-gray-500 mt-0.5">Ver historial completo</p>
          </div>
        </div>

        {/* Tarjeta 3 */}
        <div 
          onClick={() => onNavigate('notificaciones')}
          className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 hover:border-[#39A900]/50 hover:shadow-md cursor-pointer transition-all-300 flex items-center gap-3 relative"
        >
          <div className="bg-orange-50 rounded-lg p-3 text-orange-500 flex-shrink-0">
            <Bell size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">Notificaciones</p>
            <p className="text-xs text-gray-500 mt-0.5">
              {countNuevasNotif > 0 ? `${countNuevasNotif} nuevas notificaciones` : "Sin notificaciones pendientes"}
            </p>
          </div>
          {countNuevasNotif > 0 && (
            <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full shadow-sm">
              {countNuevasNotif}
            </span>
          )}
        </div>

      </div>

      {/* 4. Contador regresivo para el próximo informe */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Próxima entrega del informe</p>
          <div className="flex items-baseline gap-1.5 mt-2">
            <span className="text-4xl font-mono font-extrabold text-[#39A900] tracking-tight">{timeLeft.dias}</span>
            <span className="text-gray-400 font-mono text-xl font-bold">:</span>
            <span className="text-4xl font-mono font-extrabold text-[#39A900] tracking-tight">{timeLeft.horas}</span>
            <span className="text-gray-400 font-mono text-xl font-bold">:</span>
            <span className="text-4xl font-mono font-extrabold text-[#39A900] tracking-tight">{timeLeft.minutos}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1.5 font-medium">Plazo límite: 15 Feb 2025</p>
        </div>
        <Timer size={36} className="text-gray-300 stroke-[1.5]" />
      </div>

      {/* 5. Métricas de desempeño */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Tasa de Aprobación */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-gray-600">Tasa de Aprobación</span>
            <span className="text-sm font-extrabold text-[#39A900]">{instructor.tasaAprobacion}%</span>
          </div>
          <ProgressBar valor={instructor.tasaAprobacion} />
          <p className="text-[11px] text-gray-500">Porcentaje de informes aprobados del total</p>
        </div>

        {/* Entregas Puntuales */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-gray-600">Entregas Puntuales</span>
            <span className="text-sm font-extrabold text-blue-600">100%</span>
          </div>
          <ProgressBar valor={100} color="bg-blue-500" />
          <p className="text-[11px] text-gray-500">Informes presentados antes de la fecha límite</p>
        </div>

        {/* Tiempo de Revisión */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex flex-col justify-between min-h-[110px]">
          <span className="text-sm font-bold text-gray-600 block">Tiempo de Revisión</span>
          <div>
            <p className="text-3xl font-extrabold text-purple-600 mt-1">2.5d</p>
            <p className="text-xs text-gray-500 mt-0.5">Promedio de días transcurridos para revisión</p>
          </div>
        </div>

      </div>

    </div>
  );
}
