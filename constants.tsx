
import { StrategyData, BudgetItem, Benchmark, WorkflowStep } from './types';

export const COLORS = {
  pink: '#F472B6',
  lilac: '#957DAD',
  orange: '#FFCC99',
  lightPink: '#FFD1DC',
  lightOrange: '#FFE5B4',
  lightLilac: '#E0BBE4',
};

export const STRATEGY_FIT_DATA: StrategyData[] = [
  { label: 'Incidencia Política', value: 95 },
  { label: 'Urgencia Conflicto', value: 90 },
  { label: 'Vigilancia DDHH', value: 100 },
  { label: 'Innovación IA', value: 85 },
  { label: 'Inclusión Local', value: 95 },
];

export const BUDGET_DATA: BudgetItem[] = [
  { name: 'Talento Técnico y Legal', amount: 45000, color: COLORS.pink },
  { name: 'Formación Mediadoras', amount: 30000, color: COLORS.lilac },
  { name: 'Incidencia y Logística', amount: 25000, color: COLORS.orange },
];

export const BENCHMARKS: Benchmark[] = [
  {
    title: 'Lección de Libia',
    description: 'Consultaron a mujeres de la sociedad civil para dar recomendaciones a los hombres tomadores de decisiones.',
    action: 'Nuestra Acción: IGI como reporte técnico al Ministerio.',
    accent: COLORS.pink,
  },
  {
    title: 'Lección de Palestina',
    description: 'Usaron investigación dirigida por jóvenes para crear recomendaciones a los equipos de negociación.',
    action: 'Nuestra Acción: Auditoría Cívica con IA J-Móvil.',
    accent: COLORS.lilac,
  },
  {
    title: 'Lección de Guatemala',
    description: 'Aumentaron la participación de mujeres indígenas mediadoras en los acuerdos de paz.',
    action: 'Nuestra Acción: Red de Mediadoras en San Antonio.',
    accent: COLORS.orange,
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { id: 1, title: 'Descargar Template', subtitle: 'Concept Note RRW', color: 'bg-purple-400' },
  { id: 2, title: 'Redacción en Inglés', subtitle: 'Enfoque en Urgencia', color: 'bg-pink-400' },
  { id: 3, title: 'Enviar Email', subtitle: 'wphf-rrw@unwomen.org', color: 'bg-orange-400' },
  { id: 4, title: 'Esperar 5 Días', subtitle: 'Revisión técnica ONU', color: 'bg-green-400' },
];
