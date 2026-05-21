import React, { useState, useEffect } from 'react';
import { Users, Clock, CheckCircle, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { Informe } from '../../types';

interface CoordinadorDashboardProps {
  informes: Informe[];
  onNavigate: (tab: string) => void;
}

export default function CoordinadorDashboard({ informes, onNavigate }: CoordinadorDashboardProps) {
  const [timeLeft, setTimeLeft] = useState({ dias: '00', horas: '00', minutos: '00' });

  // Buscar informes pendientes (En revisión)
  const informesEnRevision = informes.filter(i => i.estado === "En Revision");
  const countPendientes = informesEnRevision.length;
  const countAprobados = informes.filter(i => i.estado === "Aprobado").length;
  const totalModelados = 247;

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
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* 1. Banners de alerta */}
      <div className="space-y-3">
        <div className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} className="text-orange-500 flex-shrink-0" />
            <span className="text-sm text-orange-800">
              <strong className="text-orange-900 font-bold">{countPendientes} informes</strong> pendientes de revisar. Revisa antes de la fecha límite para reporte de pago.
            </span>
          </div>
          <button 
            onClick={() => onNavigate('revisar')}
            className="text-xs text-orange-600 hover:text-orange-700 font-bold underline flex-shrink-0"
          >
            Ver ahora →
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-amber-600 flex-shrink-0" />
            <span className="text-sm text-amber-800">
              Tienes 3 informes esperando con más de 2 días de retraso en la revisión.
            </span>
          </div>
        </div>
      </div>

      {/* 2. Header + Contador */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Dashboard de Coordinación Académica</h2>
          <p className="text-sm text-gray-500">Resumen y control general del estado de informes mensuales del CGDSS</p>
        </div>

        {/* Contador regresivo institucional */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl px-4 py-3 min-w-[200px] flex flex-col justify-center">
          <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Cierre de Periodo Académico</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-2xl font-mono font-bold text-[#39A900]">{timeLeft.dias}</span>
            <span className="text-gray-400 font-mono text-sm">:</span>
            <span className="text-2xl font-mono font-bold text-[#39A900]">{timeLeft.horas}</span>
            <span className="text-gray-400 font-mono text-sm">:</span>
            <span className="text-2xl font-mono font-bold text-[#39A900]">{timeLeft.minutos}</span>
          </div>
          <span className="text-[10px] text-gray-400 mt-1 font-medium">Fecha límite: 15 Feb 2025</span>
        </div>
      </div>

      {/* 3. 4 Métricas Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        
        {/* Metrica 1: Activos */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex items-center gap-3">
          <div className="bg-[#39A900]/10 rounded-lg p-2.5 text-[#39A900] flex-shrink-0">
            <Users size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#39A900]">235</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase">Instructores Activos</p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">de 247 en planilla</p>
          </div>
        </div>

        {/* Metrica 2: Pendientes */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex items-center gap-3">
          <div className="bg-orange-100 rounded-lg p-2.5 text-orange-600 flex-shrink-0">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-orange-500">{countPendientes}</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase">Por Revisar</p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">Esperando aprobación</p>
          </div>
        </div>

        {/* Metrica 3: Aprobados */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex items-center gap-3">
          <div className="bg-[#39A900]/10 rounded-lg p-2.5 text-[#39A900] flex-shrink-0">
            <CheckCircle size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-[#39A900]">{countAprobados}</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase">Aprobados</p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">Listos para pago</p>
          </div>
        </div>

        {/* Metrica 4: Tasa de Aprobación */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 flex items-center gap-3">
          <div className="bg-blue-100 rounded-lg p-2.5 text-blue-600 flex-shrink-0">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-blue-500">89%</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase">Tasa Aprobación</p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">Promedio mensual general</p>
          </div>
        </div>

      </div>

      {/* 4. Alerta de Acción Crítica */}
      {countPendientes > 0 && (
        <div className="bg-orange-50 border border-orange-200 shadow-sm rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 rounded-lg p-2.5 text-orange-600 flex-shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-orange-900">Revisión Directa de Informes Pendientes</h3>
              <p className="text-xs text-orange-700 mt-0.5 font-medium">Hay instructores en espera de su aprobación para procesar cobros.</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('revisar')}
            className="bg-orange-500 hover:bg-orange-600 text-white text-xs h-9 px-4 rounded-lg font-bold flex items-center gap-1.5 transition-colors w-full sm:w-auto justify-center shadow"
          >
            Revisar Ahora
            <ArrowRight size={12} />
          </button>
        </div>
      )}

    </div>
  );
}
