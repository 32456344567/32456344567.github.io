"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Activity,
  ExternalLink,
  Github,
  BookOpen,
  X,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  Layers,
  Zap,
} from "lucide-react";

interface ProjectView {
  title: string;
  desc: string;
  img: string;
}

interface Project {
  id: string;
  number: string;
  title: string;
  headline: string;
  category: string;
  problem: string;
  solution: string;
  businessImpact: string;
  bullets: string[];
  metrics: { label: string; value: string; hint: string }[];
  tags: string[];
  image: string;
  views: ProjectView[];
  liveUrl: string;
  githubUrl: string;
  isCloudLive?: boolean;
  technicalDetails: {
    process: string;
    dataset: string;
    engineeringFocus: string;
  };
}

const projects: Project[] = [
  {
    id: "scada-gemelo",
    number: "01",
    title: "Optimización Operativa de PTAR & Gemelo Digital con IA",
    headline: "De 5 Días de Espera en Laboratorio a Inferencia en Segundos",
    category: "INGENIERÍA DE PROCESOS QUÍMICOS · AGUAS INDUSTRIALES",
    problem:
      "La planta operaba 'a ciegas': no conocía la calidad del efluente tratado (DBO₅) hasta 5 días después de la toma de muestras por el retraso de incubación. Por precaución ante multas del MAATE, se sobre-aireaba de forma continua con los sopladores, disparando el gasto eléctrico y rompiendo los flóculos por cizalla.",
    solution:
      "Analicé 80,000 lecturas SCADA, modelé la cinética de Monod y construí un sensor virtual con IA (Gemelo Digital) en Python y DuckDB. Redefiní la consigna de oxígeno disuelto a 1.8–2.2 mg/L validada empíricamente sobre la relación real Aire–Oxígeno–Carga de la planta, y la desplegué en una plataforma web SCADA en vivo.",
    businessImpact:
      "Ahorro de 11,810 kWh/año en consumo eléctrico de sopladores con CERO inversión de capital (CAPEX $0), garantizando un 98.17% de cumplimiento normativo ambiental TULSMA Libro VI.",
    bullets: [
      "Sensor virtual en tiempo real que anticipa desviaciones de calidad del agua antes de la descarga a cuerpo receptor.",
      "Optimización de dosificación química y clarificación en sistema DAF mediante balances de materia estequiométricos.",
      "Consola analítica OLAP en DuckDB SQL capaz de procesar 80,000 registros operativos en milisegundos sin congelar la planta.",
    ],
    metrics: [
      { label: "Cumplimiento TULSMA", value: "98.17%", hint: "Medido sobre datos reales" },
      { label: "Ahorro Energético", value: "11,810 kWh/a", hint: "En sopladores sin CAPEX" },
      { label: "Inercia Analítica", value: "0 seg", hint: "De 5 días a tiempo real" },
    ],
    tags: ["Python", "FastAPI", "DuckDB SQL", "XGBoost", "SCADA Weintek", "TULSMA Anexo 1", "Balances de Masa"],
    image: "/assets/img/ptar_scada_railway.png",
    views: [
      {
        title: "Vista 01: Monitoreo SCADA en Planta",
        desc: "Panel de control con telemetría de oxígeno disuelto, pH, caudales y turbidez en tiempo real.",
        img: "/assets/img/scada_tab1_operaciones.png",
      },
      {
        title: "Vista 02: Eficiencia Energética & OPEX",
        desc: "Curva empírica de modulación de sopladores y cálculo de ahorro de energía acumulada.",
        img: "/assets/img/scada_tab2_energia_opex.png",
      },
      {
        title: "Vista 03: Gemelo Digital & PFD Dinámico",
        desc: "Simulador de escenarios de perturbación de carga orgánica y ajuste de setpoints de clarificación.",
        img: "/assets/img/scada_tab3_gemelo_digital.png",
      },
      {
        title: "Vista 04: Consola Analítica DuckDB SQL",
        desc: "Consultas de series temporales de alta velocidad sobre registros continuos de operación.",
        img: "/assets/img/scada_tab4_sql_duckdb.png",
      },
    ],
    liveUrl: "https://01optimizacionptarefluentes-production.up.railway.app",
    githubUrl: "https://github.com/32456344567/01_Optimizacion_PTAR_Efluentes",
    isCloudLive: true,
    technicalDetails: {
      process: "Reactor aerobio de lodos activados (4,050 m³), celda DAF y sopladores con variadores VFD",
      dataset: "80,000 registros de telemetría a intervalos de 5 minutos",
      engineeringFocus: "Cinética de saturación de Monod, balance de transferencia de O₂ y sensor virtual",
    },
  },
  {
    id: "oee-throughput",
    number: "02",
    title: "Optimización de OEE, Paradas de Máquina & SMED",
    headline: "Recuperación de Capacidad Oculta sin Comprar Maquinaria Nueva",
    category: "OPERACIONES INDUSTRIALES · LEAN SMED & TOC",
    problem:
      "Una planta de galletería continua (OEE global 58.21%) evaluaba comprar una máquina adicional ($250,000 USD, 9 meses) para ganar capacidad. Al auditar 8,044 registros de telemetría, la Llenadora de Crema resultó ser el cuello de botella (37.90% OEE), perdiendo 123.5 h/mes en cambios de formato de 45 min.",
    solution:
      "Apliqué Teoría de Restricciones (TOC) y metodología Lean SMED sobre la máquina restricción (preparación externa, acoples sanitarios de cuarto de vuelta y validación de calidad en paralelo), respaldado por un tablero interactivo en FastAPI + DuckDB con simulador financiero What-If.",
    businessImpact:
      "Reducción del tiempo de cambio de 45 a 15 min (-66.7%), liberando +49.4 h/mes (+22.48 millones de galletas/año) con un beneficio proyectado de $581,609 USD/año, inversión de $23,800 USD y payback de 14.9 días.",
    bullets: [
      "Auditoría técnica de datos que corrigió lecturas acumuladas tipo odómetro y etiquetas erróneas, llevando el OEE del 10.96% inicial al 58.21% real.",
      "Matriz SMED paso a paso en Excel y caso de negocio financiero comparando CAPEX nuevo ($250K) vs. mejora operativa ($23.8K).",
      "Dashboard en FastAPI + DuckDB con 4 vistas: Diagnóstico OEE, Cuello de Botella, Simulador SMED What-If y Consola SQL.",
    ],
    metrics: [
      { label: "Setup SMED", value: "-66.7%", hint: "De 45 min a 15 min" },
      { label: "Capacidad Liberada", value: "+49.4 h/m", hint: "Sin comprar máquina nueva" },
      { label: "Beneficio Anual", value: "$581.6K", hint: "Payback en 14.9 días" },
    ],
    tags: ["Python", "FastAPI", "DuckDB SQL", "OEE (ISA-95)", "Lean SMED", "Teoría de Restricciones"],
    image: "/assets/img/oee_tab1_diagnostico.png",
    views: [
      {
        title: "Vista 01: Diagnóstico de Pérdidas OEE",
        desc: "Desglose por línea y máquina de Disponibilidad (80.12%), Rendimiento (74.05%) y Calidad (98.24%).",
        img: "/assets/img/oee_tab1_diagnostico.png",
      },
      {
        title: "Vista 02: Análisis de la Máquina Restricción",
        desc: "Aislamiento de la Llenadora de Crema (37.90% OEE) y Pareto de 123.5 h/mes en cambios de formato.",
        img: "/assets/img/oee_tab2_restriccion.png",
      },
      {
        title: "Vista 03: Caso de Negocio & Simulador SMED",
        desc: "Proyección financiera de +49.4 h/mes recuperadas frente a la compra de maquinaria ($250K).",
        img: "/assets/img/oee_tab3_business_case.png",
      },
    ],
    liveUrl: "https://02analisisoeeparadassmed-production.up.railway.app",
    githubUrl: "https://github.com/32456344567/02_Analisis_OEE_Paradas_SMED",
    isCloudLive: true,
    technicalDetails: {
      process: "Línea continua de galletería (Grandma EDNA's Biscuits — Llenadora de Crema como cuello de botella)",
      dataset: "8,044 registros de telemetría de máquina (744 horas de operación auditadas)",
      engineeringFocus: "Estándar OEE ANSI/ISA-95, Teoría de Restricciones (TOC) y Lean SMED",
    },
  },
  {
    id: "copq-scrap",
    number: "03",
    title: "Decisiones de Calidad, Reducción de Scrap y Retrabajo (COPQ)",
    headline: "Erradicando el Retrabajo a Ciegas en Piso mediante Lean Six Sigma DMAIC",
    category: "GESTIÓN DE CALIDAD · LEAN SIX SIGMA & COPQ",
    problem:
      "En piso de planta, autorizar retrabajo en piezas con defectos severos fracasa más del 50% de las veces, elevando el costo unitario de $101.31 (scrap directo) a $126.78 USD (retrabajo fallido) y consumiendo horas-hombre sin retorno.",
    solution:
      "Analicé 10,000 eventos reales de manufactura bajo ciclo DMAIC y regresión logística multivariable (ROC-AUC 0.81) para definir reglas claras de decisión en piso, entregando un Dashboard Ejecutivo (FastAPI + DuckDB), Reporte A3 Toyota y One-Point Lesson (OPL) de 3 gavetas.",
    businessImpact:
      "Ahorro neto de +$25.47 USD por pieza severa no reprocesada, proyectando +$48,784 USD/año a CAPEX $0 y devolviendo +78.0 horas-hombre a producción útil al eliminar 191 retrabajos fallidos.",
    bullets: [
      "Dashboard gerencial de 3 vistas (Resumen COPQ, Causa Raíz por velocidad/antigüedad y Eficacia de Inspección Manual vs. Sensores).",
      "Entregables para los 3 niveles de planta: Dirección (Dashboard), Ingeniería (Reporte A3 + Ishikawa 4M) y Piso (OPL plastificada).",
      "Modelado estadístico (ANOVA/Chi² y regresión logística con ROC-AUC 0.81) para predecir probabilidad de éxito de reproceso.",
    ],
    metrics: [
      { label: "Ahorro Anual", value: "+$48.8K", hint: "Proyectado a CAPEX $0" },
      { label: "Sobrecosto Evitado", value: "$25.47/u", hint: "$126.78 vs $101.31 USD" },
      { label: "Capacidad Devuelta", value: "+78.0 h", hint: "191 retrabajos fallidos evitados" },
    ],
    tags: ["Python", "FastAPI", "DuckDB SQL", "Lean Six Sigma DMAIC", "COPQ", "Reporte A3", "Power BI"],
    image: "/assets/img/copq_tab1_resumen_ejecutivo.png",
    views: [
      {
        title: "Vista 01: Resumen Ejecutivo COPQ",
        desc: "KPIs de COPQ Total ($115.9K), Tasa de Scrap (2.48%), Retrabajo (24.34%) y costo medio por desenlace.",
        img: "/assets/img/copq_tab1_resumen_ejecutivo.png",
      },
      {
        title: "Vista 02: Causa Raíz & Desempeño Operativo",
        desc: "Pareto de defectos, sobretasa por velocidad forzada (>139 u/h) y degradación por edad del activo (>8 años).",
        img: "/assets/img/copq_tab2_causa_raiz.png",
      },
      {
        title: "Vista 03: Eficacia de Inspección & Garantías",
        desc: "Comparativa de escape a garantía (Manual 1.61% vs Sensores 0.93%) y tabla de auditoría en tiempo real.",
        img: "/assets/img/copq_tab3_inspeccion_garantia.png",
      },
    ],
    liveUrl: "https://web-production-cc7d7.up.railway.app",
    githubUrl: "https://github.com/32456344567/03_Control_Calidad_Scrap_Retrabajo",
    isCloudLive: true,
    technicalDetails: {
      process: "Control de calidad en línea de manufactura y decisión operativa Scrap vs. Retrabajo",
      dataset: "10,000 eventos reales de decisiones de calidad, severidad de defecto y costos COPQ",
      engineeringFocus: "Six Sigma DMAIC, contabilidad COPQ, Reporte A3 Lean, OPL y regresión logística (ROC-AUC 0.81)",
    },
  },
  {
    id: "hse-vision-ai",
    number: "04",
    title: "HSE Vision AI — Detección de EPPs, Zonas de Riesgo y Acciones CAPA",
    headline: "De Alertas Ruidosas Frame-a-Frame a Episodios Accionables y Prevención en Piso",
    category: "VISIÓN POR COMPUTADORA · SEGURIDAD INDUSTRIAL (HSE)",
    problem:
      "Los sistemas convencionales de visión artificial disparan cientos de alertas por minuto a 25 FPS por el mismo operario, generando fatiga de alertas en supervisores, exponiendo rostros sin privacidad y sin indicar qué acción preventiva tomar.",
    solution:
      "Construí un motor de inferencia sobre CCTV existente (3x YOLOv8 + Hungarian Tracking + PolygonZone) con difuminado facial automático (privacidad por diseño) y un agregador temporal (EpisodeAggregator >= 0.8s) que consolida detecciones en episodios únicos y prioriza hotspots con acciones CAPA.",
    businessImpact:
      "Eliminación de fatiga de alertas consolidando 891 frames (3 cámaras) en 44 episodios auditables y 9 hotspots priorizados por exposición acumulada en segundos, exportando bitácora Excel CAPA y reporte ejecutivo sin cambiar cámaras.",
    bullets: [
      "Deduplicación espacio-temporal (>= 0.8 s) con seguimiento por ID de operario para registrar inicio, fin y duración real de exposición.",
      "Calibración gráfica de polígonos de riesgo (zona crítica de prensa, carril de montacargas y sendero peatonal) y privacidad facial automática.",
      "Workstation web en FastAPI con análisis de video bajo demanda, monitor RTSP/Webcam y exportación directa a Excel CAPA y Markdown.",
    ],
    metrics: [
      { label: "Episodios Auditables", value: "44", hint: "Consolidados desde 891 frames" },
      { label: "Hotspots CAPA", value: "9 zonas", hint: "Priorizados por exposición (s)" },
      { label: "Privacidad Facial", value: "100%", hint: "Blur automático en video/capturas" },
    ],
    tags: ["Python", "YOLOv8", "OpenCV", "FastAPI", "Hungarian Tracking", "PolygonZone", "CAPA"],
    image: "/assets/img/hse_vision_hud.png",
    views: [
      {
        title: "Vista 01: HUD Industrial & Zonas Calibradas",
        desc: "Detección de EPPs, polígonos de riesgo en prensa/pasillo logístico y difuminado facial automático.",
        img: "/assets/img/hse_vision_hud.png",
      },
      {
        title: "Vista 02: Proximidad Operario–Montacargas",
        desc: "Monitoreo de cruce logístico y cálculo de distancia crítica entre peatones y montacargas.",
        img: "/assets/img/hse_vision_forklift.png",
      },
    ],
    liveUrl: "https://github.com/32456344567/10_Vision_EPPs_Zonas_Riesgo_HSE#readme",
    githubUrl: "https://github.com/32456344567/10_Vision_EPPs_Zonas_Riesgo_HSE",
    isCloudLive: false,
    technicalDetails: {
      process: "Monitoreo CCTV en zona de prensas, pasillo logístico y tránsito de montacargas (CAM-01, CAM-02, CAM-03)",
      dataset: "891 frames (35.6 s @ 25 FPS) del dataset público Voxel51/Safe_and_Unsafe_Behaviours (CC BY 4.0)",
      engineeringFocus: "Deduplicación temporal de episodios, anonimización facial y priorización de acciones CAPA",
    },
  },
];

export default function ThingsIveBuilt() {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0].id);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) || projects[0];

  return (
    <section id="proyectos" className="py-24 border-b border-slate-200 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Encabezado Editorial en Español - Jerarquía Nivel 1, 2, 3 */}
        <div className="space-y-3 mb-14">
          <span className="text-xs font-mono font-semibold tracking-wider text-slate-400 uppercase block">
            03 — PROYECTOS INDUSTRIALES REALES
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#0F1E36] tracking-tight">
            Proyectos que he construido.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            Ingeniería química aplicada a planta continua: simulación de procesos, gemelos digitales, 
            control estadístico de calidad y maximización de rendimiento operativo. Cada proyecto cuenta con aplicación en vivo y código abierto.
          </p>
        </div>

        {/* Acordeón / Drawer Principal */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xl shadow-slate-100/60">
          
          {/* Pestañas de Proyectos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-slate-200 bg-slate-50/50">
            {projects.map((proj) => {
              const isSelected = activeProjectId === proj.id;

              return (
                <button
                  key={proj.id}
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`p-5 text-left transition-all border-b md:border-b-0 md:border-r last:border-r-0 flex items-start gap-4 ${
                    isSelected
                      ? "bg-white border-t-2 border-t-slate-900 shadow-sm"
                      : "hover:bg-slate-100/80 text-slate-500 border-t-2 border-t-transparent"
                  }`}
                >
                  <span
                    className={`font-mono text-xl font-bold leading-none ${
                      isSelected ? "text-[#0F1E36]" : "text-slate-400"
                    }`}
                  >
                    {proj.number}
                  </span>
                  <div>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                      {proj.category.split("·")[0]}
                    </span>
                    <h3
                      className={`text-sm sm:text-base font-bold transition-colors line-clamp-1 ${
                        isSelected ? "text-[#0F1E36]" : "text-slate-600"
                      }`}
                    >
                      {proj.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Panel Desplegado del Proyecto Seleccionado */}
          <div className="p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Información, Resumen y Métricas (Columna Izquierda) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
                      CASO DE ESTUDIO #{activeProject.number}
                    </span>
                    <span className="text-slate-300">/</span>
                    <span className="text-xs font-mono uppercase text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {activeProject.isCloudLive ? "En Producción" : "Workstation Local & Repo"}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F1E36] leading-tight">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm font-mono text-slate-500 mt-1">
                    {activeProject.headline}
                  </p>
                </div>

                {/* Subtema Estandarizado: El Pitch de Negocio (Problema vs Solución) */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-1">
                      Desafío Operacional
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60">
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 mb-1">
                      Retorno de Inversión (ROI)
                    </h4>
                    <p className="text-sm text-[#0F1E36] font-medium leading-relaxed">
                      {activeProject.businessImpact}
                    </p>
                  </div>
                </div>

                {/* Subtema Estandarizado: Métricas de Alto Impacto */}
                <div>
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Métricas Clave de Rendimiento
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {activeProject.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80"
                      >
                        <span className="block text-2xl sm:text-3xl font-mono font-bold text-[#0F1E36] tracking-tight">
                          {m.value}
                        </span>
                        <span className="block text-xs font-mono text-slate-800 font-semibold uppercase mt-1">
                          {m.label}
                        </span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                          {m.hint}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtema Estandarizado: Logros Técnicos & Metodología */}
                <div>
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Logros Técnicos & Metodología
                  </h4>
                  <div className="space-y-2">
                    {activeProject.bullets.map((b, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtema Estandarizado: Herramientas Empleadas */}
                <div>
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Herramientas Empleadas
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-mono rounded-lg border border-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* BOTONES DE ACCIÓN: DEMO EN VIVO + DETALLES COMPLETOS + GITHUB */}
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-mono font-bold rounded-xl shadow-md transition-all hover:translate-y-[-1px]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{activeProject.isCloudLive ? "ABRIR APLICACIÓN EN VIVO" : "VER DOCUMENTACIÓN & DEMO"}</span>
                  </a>

                  <button
                    onClick={() => setModalProject(activeProject)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F1E36] hover:bg-[#1B365D] text-white text-xs font-mono font-medium rounded-xl shadow-sm transition-all"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Ver caso completo & entregables</span>
                  </button>

                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#0F1E36] text-xs font-mono font-medium rounded-xl border border-slate-300 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>

              </div>

              {/* Vista Previa de la Arquitectura / UI (Columna Derecha) */}
              <div className="lg:col-span-5">
                <div className="bg-[#0F1E36] rounded-2xl p-4 sm:p-6 text-white shadow-2xl relative overflow-hidden border border-slate-800 group">
                  
                  {/* Encabezado del visor */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <Activity className="w-3.5 h-3.5 text-emerald-400" />
                      <span>VISTA_TÉCNICA // {activeProject.number}</span>
                    </span>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
                    >
                      <span>Probar App</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>

                  {/* Imagen del Proyecto con enlace directo a la app en vivo */}
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-950 border border-slate-800 cursor-pointer"
                  >
                    <Image
                      src={activeProject.image}
                      alt={activeProject.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-1.5 bg-black/80 backdrop-blur-sm rounded-lg text-xs font-mono text-white flex items-center gap-1.5">
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-400" /> Clic para abrir app
                      </span>
                    </div>
                  </a>

                  {/* Pie de la ilustración */}
                  <div className="pt-3 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>{activeProject.isCloudLive ? "ESTADO: OPERACIONAL EN LA NUBE" : "ESTADO: WORKSTATION LOCAL (FASTAPI)"}</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      {activeProject.isCloudLive ? "EN VIVO EN RAILWAY" : "CÓDIGO & VIDEO EN GITHUB"}
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* MODAL DETALLADO DE CASO DE ESTUDIO (Tipografía y jerarquía unificadas) */}
      {modalProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
            
            {/* Cabecera del Modal */}
            <div className="p-6 border-b border-slate-200 flex items-start justify-between bg-slate-50/80 sticky top-0 z-10">
              <div>
                <span className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  CASO DE ESTUDIO INDUSTRIAL // PROYECTO {modalProject.number}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0F1E36] leading-tight">
                  {modalProject.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-slate-600 mt-1">
                  {modalProject.headline}
                </p>
              </div>

              <button
                onClick={() => setModalProject(null)}
                className="p-2 rounded-lg text-slate-500 hover:text-[#0F1E36] hover:bg-slate-200/80 transition-colors"
                aria-label="Cerrar ventana"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Contenido Desplazable del Modal con Subtemas Estandarizados */}
            <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
              
              {/* Tarjeta de Resumen Ejecutivo: 3 Subtemas del Pitch */}
              <div>
                <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Diagnóstico, Solución & Retorno de Inversión
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  <div className="p-4 bg-red-50/60 rounded-xl border border-red-200/70 space-y-2">
                    <h5 className="flex items-center gap-1.5 text-xs font-mono font-semibold text-red-800 uppercase tracking-wider">
                      <TrendingDown className="w-4 h-4 text-red-600" />
                      <span>1. El Problema en Planta</span>
                    </h5>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {modalProject.problem}
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200/70 space-y-2">
                    <h5 className="flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-800 uppercase tracking-wider">
                      <Zap className="w-4 h-4 text-blue-600" />
                      <span>2. Solución de Ingeniería</span>
                    </h5>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {modalProject.solution}
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200/70 space-y-2">
                    <h5 className="flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800 uppercase tracking-wider">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      <span>3. Retorno de Inversión (ROI)</span>
                    </h5>
                    <p className="text-sm text-slate-700 leading-relaxed font-normal">
                      {modalProject.businessImpact}
                    </p>
                  </div>

                </div>
              </div>

              {/* Ficha Técnica del Proceso - Subtema Estandarizado */}
              <div>
                <h4 className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Especificaciones Técnicas del Caso
                </h4>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-xs font-mono font-semibold text-slate-500 uppercase block mb-1">
                        Tren Operativo
                      </span>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {modalProject.technicalDetails.process}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs font-mono font-semibold text-slate-500 uppercase block mb-1">
                        Base de Datos
                      </span>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {modalProject.technicalDetails.dataset}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs font-mono font-semibold text-slate-500 uppercase block mb-1">
                        Rigor de Ingeniería
                      </span>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {modalProject.technicalDetails.engineeringFocus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Galería de Vistas y Entregables de Planta - Subtema Estandarizado */}
              <div>
                <h4 className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-slate-500" />
                  <span>Vistas y Módulos de la Plataforma en Producción</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {modalProject.views.map((v, vIdx) => (
                    <div
                      key={vIdx}
                      className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 group"
                    >
                      <div className="relative aspect-video rounded-lg overflow-hidden bg-[#0F1E36] border border-slate-200">
                        <Image
                          src={v.img}
                          alt={v.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-[#0F1E36]">
                          {v.title}
                        </h5>
                        <p className="text-sm text-slate-600 leading-relaxed mt-1">
                          {v.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Banner de Enlace a la App en Vivo */}
              <div className="p-6 bg-[#0F1E36] rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-xs font-mono text-emerald-400 font-semibold uppercase flex items-center gap-1.5 justify-center sm:justify-start">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    {modalProject.isCloudLive ? "Servidor en la nube activo" : "Repositorio open-source completo"}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold">
                    {modalProject.isCloudLive
                      ? "¿Quieres interactuar con los datos y setpoints en tiempo real?"
                      : "¿Quieres revisar la arquitectura, video HUD y reportes CAPA?"}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {modalProject.isCloudLive
                      ? "La aplicación corre en vivo en Railway Cloud con todos sus módulos operativos."
                      : "Incluye motor YOLOv8, calibrador de zonas, telemetría y reportes Excel/Markdown en GitHub."}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold rounded-xl shadow-md flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>ABRIR EN PANTALLA COMPLETA</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Pie del Modal */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-500">
                Portafolio Oficial del Ing. Angelo Apolo
              </span>
              <button
                onClick={() => setModalProject(null)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-mono font-medium rounded-lg transition-colors"
              >
                Cerrar
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
