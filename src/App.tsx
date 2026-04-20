/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  Settings, 
  Eye, 
  FileText, 
  Type, 
  List, 
  CheckSquare, 
  Hash, 
  AlignLeft, 
  ChevronRight, 
  Save, 
  MoveVertical,
  X,
  Upload,
  File,
  BarChart2,
  TrendingUp,
  Users,
  MessageSquare,
  Download,
  ExternalLink,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

// --- Types ---

type FieldType = 'text' | 'textarea' | 'number' | 'checkbox' | 'select' | 'radio' | 'file';

interface FormField {
  id: string;
  type: FieldType;
  label: string;
  variableName: string;
  placeholder?: string;
  required: boolean;
  options?: string[]; // For select and radio
}

interface Form {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
}

// --- Components ---

const FIELD_ICONS: Record<FieldType, React.ReactNode> = {
  text: <Type className="w-4 h-4" />,
  textarea: <AlignLeft className="w-4 h-4" />,
  number: <Hash className="w-4 h-4" />,
  checkbox: <CheckSquare className="w-4 h-4" />,
  select: <List className="w-4 h-4" />,
  radio: <ChevronRight className="w-4 h-4" />,
  file: <Upload className="w-4 h-4" />,
};

const FIELD_LABELS: Record<FieldType, string> = {
  text: 'Texto Corto',
  textarea: 'Texto Largo',
  number: 'Número',
  checkbox: 'Casilla de Verificación',
  select: 'Desplegable',
  radio: 'Opción Única',
  file: 'Cargar Archivo',
};

export default function App() {
  const [viewMode, setViewMode] = useState<'builder' | 'preview' | 'analysis'>('builder');
  const [form, setForm] = useState<Form>({
    id: '1',
    title: 'Nuevo Formulario',
    description: 'Describe el propósito de este formulario...',
    fields: [],
  });
  
  const [mockSubmissions] = useState([
    { id: 'SUB_001', user: 'Juan Pérez', date: '2024-04-18', status: 'Completado', doc: 'factura_001.pdf', data: { email: 'juan@example.com', edad: '28' } },
    { id: 'SUB_002', user: 'María García', date: '2024-04-19', status: 'Completado', doc: 'identificacion.jpg', data: { email: 'maria@example.com', edad: '34' } },
    { id: 'SUB_003', user: 'Carlos Ruiz', date: '2024-04-20', status: 'Pendiente', doc: null, data: { email: 'carlos@example.com', edad: '22' } },
  ]);
  
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const selectedField = useMemo(() => 
    form.fields.find(f => f.id === selectedFieldId) || null
  , [form.fields, selectedFieldId]);

  // --- Handlers ---

  const addField = (type: FieldType) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newField: FormField = {
      id,
      type,
      label: `Nueva ${FIELD_LABELS[type]}`,
      variableName: `${type.toLowerCase()}_${id.slice(0, 4)}`,
      placeholder: type === 'text' || type === 'textarea' || type === 'number' ? 'e.g. Placeholder...' : undefined,
      required: false,
      options: type === 'select' || type === 'radio' ? ['Opción 1', 'Opción 2'] : undefined,
    };
    setForm(prev => ({ ...prev, fields: [...prev.fields, newField] }));
    setSelectedFieldId(newField.id);
  };

  const removeField = (id: string) => {
    setForm(prev => ({ ...prev, fields: prev.fields.filter(f => f.id !== id) }));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(f => f.id === id ? { ...f, ...updates } : f)
    }));
  };

  const updateFormMeta = (updates: Partial<Pick<Form, 'title' | 'description'>>) => {
    setForm(prev => ({ ...prev, ...updates }));
  };

  // --- Renderers ---

  const renderFieldInput = (field: FormField, isPreview: boolean = false) => {
    const inputClasses = "w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-indigo-100 transition-all placeholder:text-slate-400";
    
    switch (field.type) {
      case 'text':
        return (
          <input 
            type="text" 
            placeholder={field.placeholder} 
            className={inputClasses}
            disabled={!isPreview}
          />
        );
      case 'textarea':
        return (
          <textarea 
            placeholder={field.placeholder} 
            rows={3}
            className={inputClasses}
            disabled={!isPreview}
          />
        );
      case 'number':
        return (
          <input 
            type="number" 
            placeholder={field.placeholder} 
            className={inputClasses}
            disabled={!isPreview}
          />
        );
      case 'checkbox':
        return (
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              disabled={!isPreview}
            />
            <span className="text-sm text-slate-700">{field.label}</span>
          </div>
        );
      case 'select':
        return (
          <div className="relative group">
            <select 
              className={`${inputClasses} appearance-none cursor-pointer pr-10`}
              disabled={!isPreview}
            >
              <option value="" disabled selected>Selecciona una opción...</option>
              {field.options?.map((opt, i) => (
                <option key={i} value={opt}>{opt}</option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-indigo-500 transition-colors">
              <ChevronRight className="w-4 h-4 rotate-90" />
            </div>
          </div>
        );
      case 'radio':
        return (
          <div className="flex flex-col gap-3">
            {field.options?.map((opt, i) => (
              <label key={i} className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="radio" 
                  name={field.id}
                  className="w-4 h-4 border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  disabled={!isPreview}
                />
                <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">{opt}</span>
              </label>
            ))}
          </div>
        );
      case 'file':
        return (
          <div className={`w-full border-2 border-dashed border-slate-200 rounded-lg p-6 bg-slate-50 flex flex-col items-center justify-center gap-2 transition-all ${isPreview ? 'hover:border-indigo-300 hover:bg-indigo-50/30 cursor-pointer' : ''}`}>
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100 text-slate-400">
              <Upload className="w-5 h-5" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-slate-600">Haz clic para subir o arrastra y suelta</p>
              <p className="text-[10px] text-slate-400 mt-1">PDF, DOCX, Imágenes (Máx. 10MB)</p>
            </div>
            {isPreview && (
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
              />
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden italic-none">
      {/* Header / Navigation Bar */}
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
            <FileText className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-semibold">FormBuilder Pro</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{form.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 p-1 rounded-lg mr-4 ring-1 ring-slate-200">
            <button 
              onClick={() => setViewMode('builder')}
              className={`px-4 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all ${
                viewMode === 'builder' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Constructor
            </button>
            <button 
              onClick={() => setViewMode('preview')}
              className={`px-4 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all ${
                viewMode === 'preview' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Vista Previa
            </button>
            <button 
              onClick={() => setViewMode('analysis')}
              className={`px-4 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all ${
                viewMode === 'analysis' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Resultados
            </button>
          </div>
          
          <span className="text-[10px] text-slate-400 italic mr-2 font-medium tracking-tight">Cambios guardados</span>
          <button className="px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700 transition-all flex items-center gap-2 ring-1 ring-indigo-700/10">
            <Save className="w-3.5 h-3.5" />
            Publicar
          </button>
        </div>
      </nav>

      <main className="flex flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {viewMode === 'analysis' ? (
            <motion.div 
              key="analysis"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex-1 overflow-y-auto bg-slate-50 p-8"
            >
              <div className="max-w-6xl mx-auto space-y-8">
                <header className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Análisis de Respuestas</h2>
                    <p className="text-sm text-slate-500">Resumen ejecutivo y métricas de rendimiento del formulario.</p>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        const csvContent = "data:text/csv;charset=utf-8," 
                          + "ID,Usuario,Fecha,Estado,Documento\n"
                          + mockSubmissions.map(s => `${s.id},${s.user},${s.date},${s.status},${s.doc || 'N/A'}`).join("\n");
                        const encodedUri = encodeURI(csvContent);
                        const link = document.createElement("a");
                        link.setAttribute("href", encodedUri);
                        link.setAttribute("download", `reporte_${form.title.toLowerCase().replace(/\s+/g, '_')}.csv`);
                        document.body.appendChild(link);
                        link.click();
                      }}
                      className="px-3 py-1.5 text-xs font-bold bg-indigo-600 text-white rounded-md hover:bg-indigo-700 shadow-sm flex items-center gap-2"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Descargar Reporte Completo
                    </button>
                  </div>
                </header>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Respuestas Totales', value: '124', icon: <Users />, color: 'bg-indigo-500' },
                    { label: 'Tasa de Conversión', value: '68%', icon: <TrendingUp />, color: 'bg-emerald-500' },
                    { label: 'Tiempo Promedio', value: '2m 14s', icon: <X />, color: 'bg-amber-500' },
                    { label: 'Sentimiento IA', value: 'Positivo', icon: <MessageSquare />, color: 'bg-purple-500' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                      <div className={`w-10 h-10 ${stat.color} text-white rounded-lg flex items-center justify-center shadow-sm`}>
                        {React.cloneElement(stat.icon as React.ReactElement, { className: 'w-5 h-5' })}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                        <p className="text-xl font-bold text-slate-700">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Respuestas por Día</h3>
                      <BarChart2 className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Lun', val: 12 }, { name: 'Mar', val: 18 }, { name: 'Mie', val: 15 },
                          { name: 'Jue', val: 25 }, { name: 'Vie', val: 32 }, { name: 'Sab', val: 12 }, { name: 'Dom', val: 10 }
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                          <YAxis fontSize={10} axisLine={false} tickLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                            cursor={{ fill: '#f8fafc' }}
                          />
                          <Bar dataKey="val" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={32} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Distribución de Canales</h3>
                      <TrendingUp className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Directo', value: 400 },
                              { name: 'Social', value: 300 },
                              { name: 'Email', value: 200 },
                            ]}
                            cx="50%" cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            <Cell fill="#6366f1" />
                            <Cell fill="#10b981" />
                            <Cell fill="#f59e0b" />
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Detailed Submissions Table */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Respuestas Detalladas</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">Listado completo de participaciones y archivos adjuntos.</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50/50">
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">ID</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Usuario / Ref</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Fecha</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">Documento Adjunto</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {mockSubmissions.map((sub) => (
                          <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 text-[11px] font-mono text-slate-400">#{sub.id}</td>
                            <td className="px-6 py-4">
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-slate-700">{sub.user}</span>
                                <span className="text-[10px] text-slate-400">{sub.data.email}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                                <Calendar className="w-3 h-3" />
                                {sub.date}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              {sub.doc ? (
                                <div className="flex items-center gap-2">
                                  <div className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold flex items-center gap-1.5 border border-indigo-100">
                                    <File className="w-3 h-3" />
                                    {sub.doc}
                                  </div>
                                  <button className="text-slate-300 hover:text-indigo-500 transition-colors">
                                    <Download className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-300 italic">Sin archivos</span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-1 ml-auto text-[10px] font-bold uppercase tracking-tight">
                                Ver Más <ExternalLink className="w-3 h-3" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center">
                    <button className="text-[10px] font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-widest">
                      Cargar más respuestas
                    </button>
                  </div>
                </div>

                {/* AI Insights Section */}
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl p-8 text-white shadow-lg overflow-hidden relative group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                    <Settings className="w-32 h-32 rotate-12" />
                  </div>
                  <div className="relative z-10 space-y-4 max-w-2xl">
                    <div className="flex items-center gap-2">
                       <div className="px-2 py-1 bg-white/20 rounded text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">Power by Gemini IA</div>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight">Perspectivas Inteligentes</h3>
                    <p className="text-indigo-100 text-sm leading-relaxed">
                      "Basado en las últimas 124 respuestas, la tendencia principal es una alta demanda por servicios digitales. 
                      El campo 'Comentarios' revela que el 40% de los usuarios prefieren una interfaz más simple. 
                      Se recomienda priorizar el rediseño de la sección de contacto."
                    </p>
                    <button className="px-6 py-2 bg-white text-indigo-600 rounded font-bold text-xs shadow-xl hover:bg-indigo-50 transition-colors">
                      Generar Reporte Detallado
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : viewMode === 'preview' ? (
            <motion.div 
              key="preview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 overflow-y-auto p-12 bg-slate-50 flex justify-center"
            >
              <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-sm p-8 flex flex-col gap-8 self-start">
                <header>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{form.title}</h2>
                  <p className="text-sm text-slate-500 mt-1">{form.description}</p>
                </header>

                <div className="space-y-6">
                  {form.fields.map((field) => (
                    <div key={field.id} className="space-y-2">
                      {field.type !== 'checkbox' && (
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-2">
                          {field.label} {field.required && <span className="text-red-500">*</span>}
                        </label>
                      )}
                      {renderFieldInput(field, true)}
                    </div>
                  ))}
                  {form.fields.length === 0 && (
                    <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-100 rounded-lg">
                      <p className="text-sm">Este formulario no tiene campos aún.</p>
                    </div>
                  )}
                  {form.fields.length > 0 && (
                    <div className="pt-8 border-t border-slate-100">
                      <button className="w-full py-2.5 bg-indigo-600 text-white text-sm font-bold rounded shadow-sm hover:bg-indigo-700 transition-colors">
                        Enviar Formulario
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Left Sidebar: Form Elements */}
              <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
                <div className="p-4 border-b border-slate-100">
                  <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">Elementos del Formulario</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(FIELD_ICONS) as FieldType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => addField(type)}
                        className="flex flex-col items-center justify-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:border-indigo-300 hover:bg-indigo-50 group transition-all"
                      >
                        <div className="text-slate-400 group-hover:text-indigo-500 mb-1 transition-colors">
                          {FIELD_ICONS[type]}
                        </div>
                        <span className="text-[10px] font-medium text-slate-600 group-hover:text-indigo-700">{FIELD_LABELS[type].split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 mt-auto border-t border-slate-100 bg-slate-50/50">
                  <h2 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4 tracking-widest">Información</h2>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3 p-2 text-[10px] font-bold text-slate-500 bg-white border border-slate-100 rounded shadow-sm">
                       <span className="w-2 h-2 rounded-full bg-emerald-500" /> READY_FOR_DEPLOY
                    </div>
                  </div>
                </div>
              </aside>

              {/* Main Canvas Area */}
              <section className="flex-1 overflow-y-auto bg-slate-50 p-10 flex flex-col items-center">
                <div className="w-full max-w-2xl bg-white shadow-sm rounded-xl border border-slate-200 p-8 flex flex-col gap-8 min-h-[600px] relative">
                  {/* Form Header Editor */}
                  <header className="group">
                     <input 
                      type="text" 
                      value={form.title}
                      onChange={(e) => updateFormMeta({ title: e.target.value })}
                      className="w-full text-2xl font-bold text-slate-800 tracking-tight bg-transparent border-none outline-none focus:ring-0 placeholder:text-slate-300 p-0"
                      placeholder="Título del Formulario"
                    />
                    <textarea 
                      value={form.description}
                      onChange={(e) => updateFormMeta({ description: e.target.value })}
                      className="w-full text-sm text-slate-500 bg-transparent border-none outline-none focus:ring-0 placeholder:text-slate-300 resize-none h-auto p-0 mt-1"
                      placeholder="Describe el propósito de este formulario..."
                      rows={2}
                    />
                  </header>

                  {/* List of Fields */}
                  <div className="space-y-4">
                    {form.fields.map((field, index) => (
                      <motion.div 
                        key={field.id}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => setSelectedFieldId(field.id)}
                        className={`relative p-5 border-2 transition-all rounded-lg group ${
                          selectedFieldId === field.id 
                          ? 'border-indigo-500 bg-indigo-50/20' 
                          : 'border-transparent hover:border-indigo-200 bg-white'
                        }`}
                      >
                        {/* Selected Indicator Badge */}
                        {selectedFieldId === field.id && (
                          <div className="absolute -top-3 left-4 bg-indigo-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest shadow-sm">Seleccionado</div>
                        )}

                        <div className="flex flex-col gap-3">
                          <div className="flex justify-between items-start">
                            <label className="text-xs font-bold text-slate-600 uppercase">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute -right-12 top-1/2 -translate-y-1/2 flex-col">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeField(field.id);
                                }}
                                className="p-1.5 bg-white border border-slate-200 rounded shadow-sm text-slate-400 hover:text-red-500 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          {renderFieldInput(field)}
                        </div>
                      </motion.div>
                    ))}

                    {form.fields.length === 0 && (
                      <div className="relative p-10 border-2 border-transparent hover:border-indigo-200 rounded-lg border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[120px] transition-all">
                        <span className="text-slate-400 text-sm font-medium">Añade elementos desde el panel lateral</span>
                        <Plus className="w-5 h-5 text-slate-300 mt-2" />
                      </div>
                    )}
                  </div>
                </div>
              </section>

              {/* Right Sidebar: Properties */}
              <aside className="w-72 bg-white border-l border-slate-200 flex flex-col shrink-0">
                <div className="h-12 border-b border-slate-100 flex items-center px-4 shrink-0">
                  <h2 className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Ajustes del Elemento</h2>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                  {selectedField ? (
                    <div className="p-5 space-y-6">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500">Etiqueta del Campo</label>
                        <input 
                          type="text" 
                          value={selectedField.label}
                          onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                          className="w-full text-sm border border-slate-200 rounded px-3 py-2 outline-none focus:border-indigo-500 transition-all bg-white"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500">Nombre de Variable</label>
                        <input 
                          type="text" 
                          value={selectedField.variableName}
                          onChange={(e) => {
                            // Basic sanitization: only alphanumeric and underscores
                            const sanitized = e.target.value.replace(/[^a-zA-Z0-9_]/g, '');
                            updateField(selectedField.id, { variableName: sanitized });
                          }}
                          className="w-full text-[10px] bg-slate-50 p-2 rounded border border-slate-200 text-indigo-600 font-mono outline-none focus:border-indigo-500 transition-all"
                        />
                        <p className="text-[9px] text-slate-400 italic">Identificador único para exportación de datos.</p>
                      </div>

                      {(selectedField.type === 'text' || selectedField.type === 'textarea' || selectedField.type === 'number') && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-500">Sugerencia (Placeholder)</label>
                          <input 
                            type="text" 
                            value={selectedField.placeholder || ''}
                            onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                            className="w-full text-sm border border-slate-200 rounded px-3 py-2 outline-none focus:border-indigo-500 transition-all bg-white"
                          />
                        </div>
                      )}

                      {(selectedField.type === 'select' || selectedField.type === 'radio') && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-semibold text-slate-500">Opciones</label>
                            <div className="flex gap-1">
                               <button 
                                onClick={() => updateField(selectedField.id, { 
                                  options: [...(selectedField.options || []), `Opción ${(selectedField.options?.length || 0) + 1}`] 
                                })}
                                className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded font-bold hover:bg-indigo-100 transition-colors"
                              >
                                + Añadir
                              </button>
                            </div>
                          </div>
                          
                          {/* Individual Edit */}
                          <div className="space-y-2">
                            {selectedField.options?.map((opt, i) => (
                              <div key={i} className="flex gap-2">
                                <input 
                                  type="text" 
                                  value={opt}
                                  onChange={(e) => {
                                    const newOpts = [...(selectedField.options || [])];
                                    newOpts[i] = e.target.value;
                                    updateField(selectedField.id, { options: newOpts });
                                  }}
                                  className="flex-1 text-xs border border-slate-100 rounded px-2 py-1.5 outline-none focus:border-indigo-400 focus:bg-white bg-slate-50/50"
                                />
                                <button 
                                  onClick={() => {
                                    const newOpts = (selectedField.options || []).filter((_, idx) => idx !== i);
                                    updateField(selectedField.id, { options: newOpts });
                                  }}
                                  className="text-slate-300 hover:text-red-500 p-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>

                          {/* Bulk Edit */}
                          <div className="pt-4 border-t border-slate-50 space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Edición Masiva</label>
                            <p className="text-[10px] text-slate-500 italic">Una opción por línea:</p>
                            <textarea 
                              className="w-full text-xs border border-slate-100 rounded px-3 py-2 outline-none focus:border-indigo-400 focus:bg-white bg-slate-50/50 min-h-[100px] font-mono"
                              value={selectedField.options?.join('\n') || ''}
                              onChange={(e) => {
                                const newOpts = e.target.value.split('\n').filter(line => line.trim() !== '');
                                updateField(selectedField.id, { options: newOpts });
                              }}
                              placeholder="Ejemplo:&#10;Opción A&#10;Opción B&#10;Opción C"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between py-2 border-t border-slate-50 mt-4">
                        <span className="text-xs font-semibold text-slate-500">Campo Obligatorio</span>
                        <button 
                          onClick={() => updateField(selectedField.id, { required: !selectedField.required })}
                          className={`w-8 h-4 rounded-full relative transition-all shadow-inner ${selectedField.required ? 'bg-indigo-600' : 'bg-slate-200'}`}
                        >
                          <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all shadow-sm ${selectedField.required ? 'right-0.5' : 'left-0.5'}`} />
                        </button>
                      </div>

                      <div className="pt-4">
                        <button className="w-full py-2 bg-slate-900 text-white text-xs font-bold rounded shadow-sm hover:bg-black transition-colors ring-1 ring-black">
                          Guardar Ajustes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-50/30">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 border border-slate-100">
                        <Settings className="w-6 h-6 text-slate-300" />
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sin Selección</p>
                      <p className="text-[10px] text-slate-400 italic">Selecciona un campo para editar</p>
                    </div>
                  )}
                </div>

                <div className="mt-auto p-5 border-t border-slate-100 bg-slate-50/50">
                  <p className="text-[10px] text-slate-400 leading-relaxed uppercase font-bold mb-2 tracking-wide">Component Health</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-emerald-500 rounded-full"></div>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">READY</span>
                  </div>
                </div>
              </aside>
            </>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
