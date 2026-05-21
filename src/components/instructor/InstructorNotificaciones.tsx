import React, { useState } from 'react';
import { Bell, CheckCircle, AlertCircle, Trash2, Check, BookOpen } from 'lucide-react';
import { Notificacion } from '../../types';

interface InstructorNotificacionesProps {
  notificaciones: Notificacion[];
  onMarcarLeida: (id: number) => void;
  onEliminarNotificacion: (id: number) => void;
  onMarcarTodasLeidas: () => void;
  onVerInforme: (informeId: string) => void;
  onShowToast: (msg: string) => void;
}

export default function InstructorNotificaciones({
  notificaciones,
  onMarcarLeida,
  onEliminarNotificacion,
  onMarcarTodasLeidas,
  onVerInforme,
  onShowToast,
}: InstructorNotificacionesProps) {
  // Filtro de pestañas: 'todas' | 'sinLeer' | 'leidas'
  const [filter, setFilter] = useState<'todas' | 'sinLeer' | 'leidas'>('todas');

  const unreadCount = notificaciones.filter(n => !n.leida).length;
  const readCount = notificaciones.filter(n => n.leida).length;

  const filteredNotif = notificaciones.filter((n) => {
    if (filter === 'sinLeer') return !n.leida;
    if (filter === 'leidas') return n.leida;
    return true;
  });

  const handleMarcarTodas = () => {
    if (unreadCount === 0) {
      onShowToast('No hay notificaciones sin leer');
      return;
    }
    onMarcarTodasLeidas();
    onShowToast('Todas las notificaciones marcadas como leídas');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Notificaciones</h2>
          <p className="text-sm text-gray-500">
            {unreadCount > 0 ? `${unreadCount} notificaciones sin leer` : "Estás al día con tus notificaciones"}
          </p>
        </div>
        <button 
          onClick={handleMarcarTodas}
          className="text-xs text-[#39A900] hover:text-[#2D8600] font-bold underline flex items-center gap-1 transition-colors bg-transparent border-0"
        >
          <Check size={14} />
          Marcar todas como leídas
        </button>
      </div>

      {/* Tabs / Filtros */}
      <div className="flex gap-1 bg-white border border-gray-200 shadow-sm p-1 rounded-lg w-fit mb-4">
        <button
          onClick={() => setFilter('todas')}
          className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
            filter === 'todas'
              ? 'bg-[#39A900] text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Todas ({notificaciones.length})
        </button>
        <button
          onClick={() => setFilter('sinLeer')}
          className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
            filter === 'sinLeer'
              ? 'bg-[#39A900] text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Sin leer ({unreadCount})
        </button>
        <button
          onClick={() => setFilter('leidas')}
          className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
            filter === 'leidas'
              ? 'bg-[#39A900] text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Leídas ({readCount})
        </button>
      </div>

      {/* Listado */}
      {filteredNotif.length === 0 ? (
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 text-center text-gray-500">
          No tienes notificaciones en esta categoría.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotif.map((n) => {
            // Estilo según tipo
            const isUnread = !n.leida;
            let borderClass = 'border-gray-200 bg-white';
            let iconBg = 'bg-blue-50 text-blue-500';
            let IconComponent = Bell;

            if (isUnread) {
              if (n.tipo === 'correccion') {
                borderClass = 'border-l-4 border-l-orange-500 border-y border-r border-gray-200 bg-white shadow-sm';
                iconBg = 'bg-orange-50 text-orange-500';
                IconComponent = AlertCircle;
              } else if (n.tipo === 'aprobado') {
                borderClass = 'border-l-4 border-l-[#39A900] border-y border-r border-gray-200 bg-white shadow-sm';
                iconBg = 'bg-[#39A900]/10 text-[#39A900]';
                IconComponent = CheckCircle;
              } else {
                borderClass = 'border-l-4 border-l-blue-500 border-y border-r border-gray-200 bg-white shadow-sm';
                iconBg = 'bg-blue-50 text-blue-500';
                IconComponent = Bell;
              }
            } else {
              // Leída: opacidad reducida y bordes estándar
              borderClass = 'bg-gray-50 border border-gray-200 opacity-70';
              if (n.tipo === 'correccion') {
                iconBg = 'bg-orange-50/50 text-orange-400/80';
                IconComponent = AlertCircle;
              } else if (n.tipo === 'aprobado') {
                iconBg = 'bg-[#39A900]/5 text-[#39A900]/80';
                IconComponent = CheckCircle;
              } else {
                iconBg = 'bg-blue-50/50 text-blue-400/80';
                IconComponent = Bell;
              }
            }

            return (
              <div 
                key={n.id}
                className={`rounded-r-xl p-4 transition-all duration-200 ${borderClass}`}
              >
                <div className="flex gap-3">
                  {/* Icono izquierdo */}
                  <div className="mt-0.5 flex-shrink-0">
                    <div className={`rounded-full p-1.5 ${iconBg}`}>
                      <IconComponent size={14} />
                    </div>
                  </div>

                  {/* Detalle */}
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <span className={`text-sm font-bold leading-snug ${isUnread ? 'text-gray-800' : 'text-gray-600'}`}>{n.titulo}</span>
                      {isUnread && (
                        <span className="bg-[#2D8600] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex-shrink-0 shadow-sm">
                          Nueva
                        </span>
                      )}
                    </div>
                    
                    <p className={`text-xs leading-relaxed ${isUnread ? 'text-gray-600' : 'text-gray-500'}`}>{n.descripcion}</p>
                    
                    <div className="flex justify-between items-center pt-2 mt-2 border-t border-gray-100">
                      <span className="text-[10px] text-gray-400 font-bold">{n.fechaExacta || n.fecha}</span>
                      
                      <div className="flex gap-2">
                        {isUnread && (
                          <button 
                            onClick={() => onMarcarLeida(n.id)}
                            className="text-[10px] text-[#39A900] hover:text-[#2D8600] font-bold underline bg-transparent border-0 p-0"
                          >
                            Marcar leída
                          </button>
                        )}
                        {n.informeId && (
                          <button 
                            onClick={() => onVerInforme(n.informeId!)}
                            className="text-[10px] text-gray-500 hover:text-gray-800 font-bold underline bg-transparent border-0 p-0 flex items-center gap-0.5"
                          >
                            <BookOpen size={10} />
                            Ver informe
                          </button>
                        )}
                        <button 
                          onClick={() => onEliminarNotificacion(n.id)}
                          className="text-red-400 hover:text-red-600 hover:bg-red-50 p-0.5 rounded transition-colors"
                          title="Eliminar notificación"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
