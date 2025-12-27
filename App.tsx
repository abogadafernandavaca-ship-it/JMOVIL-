
import React from 'react';
import StrategyRadarChart from './components/RadarChart';
import BudgetChart from './components/BudgetChart';
import AIAssistant from './components/AIAssistant';
import { STRATEGY_FIT_DATA, BUDGET_DATA, BENCHMARKS, WORKFLOW_STEPS, COLORS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <header className="bg-gradient-to-br from-[#E0BBE4] via-[#FFD1DC] to-[#FFE5B4] py-24 px-6 text-center relative overflow-hidden shadow-lg">
        <div className="max-w-5xl mx-auto relative z-10">
          <span className="bg-white/40 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em] text-[#957DAD] mb-8 inline-block shadow-sm">
            Postulación ONU Mujeres - RRW 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#4A4A4A] mb-6 leading-tight">
            Vigilancia de la Paz y <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] to-[#957DAD]">
              IA Feminista
            </span>
          </h1>
          <p className="text-xl md:text-3xl font-light max-w-3xl mx-auto text-gray-600 leading-relaxed">
            Red de Mujeres Mediadoras de San Antonio de Pichincha: Auditoría Cívica para la Gobernanza Inclusiva.
          </p>
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
             <div className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full text-sm font-bold border border-white">#PeaceTech</div>
             <div className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full text-sm font-bold border border-white">#Track2Diplomacy</div>
             <div className="px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full text-sm font-bold border border-white">#JusticeReform</div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-white/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-20 -right-20 w-[30rem] h-[30rem] bg-orange-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </header>

      <main className="max-w-6xl mx-auto py-20 px-6 space-y-24">
        
        {/* SECTION 1: STRATEGIC FIT */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#4A4A4A] mb-6">El "Match" Estratégico RRW</h2>
            <div className="w-24 h-2 bg-[#F472B6] mx-auto rounded-full mb-6"></div>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Transformamos el Centro de Mediación en un mecanismo de incidencia nacional (Track 2) para cumplir con los estándares de la ONU.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="bg-white rounded-[2.5rem] shadow-xl border-2 border-purple-50 p-10 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-3 h-full bg-[#F472B6]"></div>
              <h3 className="text-2xl font-black mb-6 text-[#F472B6]">¿Por qué ganamos con esto?</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                ONU Mujeres prioriza proyectos que permitan influir en la <strong>implementación de acuerdos de paz</strong> o en el <strong>monitoreo de seguridad</strong> de manera innovadora.
              </p>
              <ul className="space-y-4">
                {[
                  'IA J-Móvil audita la impunidad en casos de VBG.',
                  'La Red genera el Índice de Gobernanza Inclusiva (IGI).',
                  'Los datos se presentan como Recomendaciones Clave.'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col items-center bg-white p-6 rounded-[2.5rem] shadow-lg border border-gray-100">
              <StrategyRadarChart data={STRATEGY_FIT_DATA} />
              <p className="text-[10px] text-gray-400 mt-4 uppercase font-bold tracking-widest italic">Alineación con criterios UN-RRW</p>
            </div>
          </div>
        </section>

        {/* SECTION 2: AI ASSISTANT (New Feature) */}
        <section>
          <AIAssistant />
        </section>

        {/* SECTION 3: BENCHMARKS */}
        <section className="bg-[#FDF2F8] rounded-[4rem] p-16 shadow-inner">
          <h2 className="text-4xl font-black text-center mb-12 text-[#4A4A4A]">Siguiendo los Pasos de las Financiadas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {BENCHMARKS.map((benchmark, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border-t-[10px] transform hover:-translate-y-2 transition-transform duration-300" style={{ borderColor: benchmark.accent }}>
                <h4 className="font-black mb-4 uppercase text-xs tracking-tighter" style={{ color: benchmark.accent }}>{benchmark.title}</h4>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed italic">"{benchmark.description}"</p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm font-bold" style={{ color: benchmark.accent }}>{benchmark.action}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: WORKFLOW */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-[#4A4A4A]">Paso a Paso de la Postulación</h2>
            <p className="text-gray-400 mt-2">Nuestra ruta crítica hacia el éxito.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.id} className="relative group">
                <div className={`p-8 rounded-3xl border-2 border-gray-100 text-center shadow-sm transition-all group-hover:border-purple-200 group-hover:bg-white`}>
                  <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg mx-auto mb-6 transform group-hover:rotate-12 transition-transform`}>
                    {step.id}
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{step.title}</h4>
                  <p className="text-xs text-gray-400 italic font-medium">{step.subtitle}</p>
                </div>
                {step.id < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 text-gray-200 z-10">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: BUDGET */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-black mb-8 text-[#4A4A4A]">Proyección de Inversión Social</h2>
            <p className="text-lg leading-relaxed text-gray-500 mb-10">
              El WPHF-RRW permite solicitar hasta <strong>$100,000 USD</strong> para un periodo de <strong>6 meses</strong>. Es un fondo táctico para generar cambios políticos rápidos y sostenibles.
            </p>
            <div className="space-y-6">
              {BUDGET_DATA.map((item, i) => (
                <div key={i} className="p-6 bg-white border-2 border-gray-50 rounded-3xl shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-lg font-bold text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-2xl font-black" style={{ color: item.color }}>${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 flex flex-col items-center bg-white p-8 rounded-[3rem] shadow-xl border border-gray-50">
            <BudgetChart data={BUDGET_DATA} />
            <p className="text-[10px] text-gray-400 mt-4 uppercase font-bold tracking-widest italic">Distribución Estratégica Grant</p>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="text-center py-20 bg-gradient-to-r from-purple-100 via-pink-50 to-orange-100 rounded-[4rem] relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-5xl font-black mb-6 text-[#4A4A4A]">¿Lista para el Despegue, Capitana?</h2>
            <p className="mb-12 max-w-2xl mx-auto text-xl text-gray-600 font-semibold italic">
              "El algoritmo de la paz no lo escriben los ingenieros, lo escriben las mujeres que se niegan al silencio."
            </p>
            <button className="bg-white px-12 py-5 rounded-full font-black text-lg shadow-xl border-4 border-[#E0BBE4] text-[#957DAD] transform hover:scale-105 active:scale-95 transition-all">
              Misión: Descolonizar la Justicia
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </section>

      </main>

      <footer className="py-20 text-center text-gray-400 text-xs uppercase tracking-[0.3em] font-bold border-t border-gray-50">
        Socialaw & Fundación Raíces | UN-RRW Strategy Portal 2026
      </footer>
    </div>
  );
};

export default App;
