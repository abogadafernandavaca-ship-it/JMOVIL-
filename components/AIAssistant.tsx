
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { COLORS } from '../constants';

const AIAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const gemini = new GeminiService();

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    const response = await gemini.generateConceptNote(prompt);
    setResult(response);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-[3rem] p-8 shadow-2xl border-4 border-[#E0BBE4] relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L1 21h22L12 2zm0 3.45l8.15 14.1H3.85L12 5.45zM11 16h2v2h-2zm0-7h2v5h-2z" />
        </svg>
      </div>

      <div className="relative z-10">
        <h3 className="text-2xl font-black text-[#4A4A4A] mb-2">Asistente de Estrategia RRW</h3>
        <p className="text-gray-500 mb-6 text-sm">Escribe los puntos clave de tu propuesta y la IA los transformará en un pitch de nivel ONU.</p>
        
        <div className="space-y-4">
          <textarea
            className="w-full h-32 p-4 rounded-2xl border-2 border-purple-100 focus:border-[#F472B6] outline-none transition-colors text-sm"
            placeholder="Ej: Necesitamos financiamiento para escalar J-Móvil en 3 nuevas parroquias debido al aumento del 20% en casos de impunidad..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          
          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-4 rounded-full font-bold text-white shadow-lg transition-all transform hover:scale-[1.02] active:scale-95 ${loading ? 'bg-gray-400' : 'bg-gradient-to-r from-[#F472B6] to-[#957DAD]'}`}
          >
            {loading ? 'Generando Estrategia...' : 'Generar Concept Note (English)'}
          </button>

          {result && (
            <div className="mt-6 p-6 bg-purple-50 rounded-2xl border-2 border-purple-100 animate-in fade-in slide-in-from-bottom-4">
              <h4 className="font-bold text-[#957DAD] mb-2 text-xs uppercase tracking-widest">Resultado del Estratega:</h4>
              <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
