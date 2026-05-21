import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FileText, Award, Calendar, CheckCircle } from 'lucide-react';
import { Informe } from '../../types';
import { ProgressBar } from '../common';

interface InstructorCumplimientoProps {
  informes: Informe[];
}

export default function InstructorCumplimiento({ informes }: InstructorCumplimientoProps) {
  // Datos simulados para la gráfica evolutiva
  const chartData = [
    { mes: 'Sep', valor: 8.5 },
    { mes: 'Oct', valor: 8.8 },
    { mes: 'Nov', valor: 7.9 }, // Bajo un poco por la corrección solicitada
    { mes: 'Dic', valor: 9.0 },
    { mes: 'Ene', valor: 9.5 },
    { mes: 'Feb', valor: 9.2 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Mi Cumplimiento</h2>
        <p className="text-sm text-gray-500">Evaluación del desempeño académico basado en tus informes entregados</p>
      </div>

      {/* Card Central Promedio */}
      <div className="bg-[#39A900]/5 border border-[#39A900]/20 rounded-xl p-6 mb-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-5xl font-extrabold text-[#39A900] tracking-tight">9.2</span>
              <span className="text-lg text-gray-400 font-bold">/ 10</span>
            </div>
            <p className="text-sm font-bold text-gray-800">Calificación Promedio General</p>
            <p className="text-xs text-gray-600">Basado en el análisis de 4 informes aprobados de contratación</p>
          </div>
          <div className="text-right">
            <span className="bg-[#39A900] text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block uppercase tracking-wider shadow-sm">
              Excelente
            </span>
          </div>
        </div>
      </div>

      {/* 4 Métricas Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        
        {/* Métrica 1 */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 space-y-2">
          <p className="text-xs font-bold text-gray-500">Tasa Aprobación</p>
          <p className="text-2xl font-extrabold text-[#39A900]">75%</p>
          <ProgressBar valor={75} />
          <p className="text-[10px] text-gray-400 font-bold">Informes aprobados en 1ª</p>
        </div>

        {/* Métrica 2 */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 space-y-2">
          <p className="text-xs font-bold text-gray-500">Puntualidad</p>
          <p className="text-2xl font-extrabold text-blue-600">100%</p>
          <ProgressBar valor={100} color="bg-blue-500" />
          <p className="text-[10px] text-gray-400 font-bold">Entregas en fecha límite</p>
        </div>

        {/* Métrica 3 */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 space-y-2">
          <p className="text-xs font-bold text-gray-500">Calidad de Evidencia</p>
          <p className="text-2xl font-extrabold text-purple-600">85%</p>
          <ProgressBar valor={85} color="bg-purple-500" />
          <p className="text-[10px] text-gray-400 font-bold">Evaluación de portafolio</p>
        </div>

        {/* Métrica 4 */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 space-y-1 flex flex-col justify-between">
          <p className="text-xs font-bold text-gray-500">1ª Revisión</p>
          <div>
            <p className="text-2xl font-extrabold text-orange-500">2.5d</p>
            <p className="text-[10px] text-gray-400 font-bold mt-1">Promedio de días de espera</p>
          </div>
        </div>

      </div>

      {/* Gráfica de Líneas */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-5">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Evolución de Calificaciones Mensuales</h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis 
                dataKey="mes" 
                stroke="#64748b" 
                fontSize={11} 
                tickLine={false} 
              />
              <YAxis 
                domain={[0, 10]} 
                stroke="#64748b" 
                fontSize={11} 
                tickLine={false} 
                ticks={[0, 2, 4, 6, 8, 10]}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  borderColor: '#cbd5e1', 
                  borderRadius: '8px',
                  color: '#1e293b',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="valor" 
                stroke="#39A900" 
                strokeWidth={3} 
                dot={{ stroke: '#39A900', strokeWidth: 2, r: 4, fill: '#ffffff' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
