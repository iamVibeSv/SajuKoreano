import { useState, useCallback } from 'react';
import InputForm from './components/InputForm';
import SajuResults from './components/SajuResults';
import { calculateSajuChart, type SajuChart } from './utils/sajuCalculations';

export default function App() {
  const [chart, setChart] = useState<SajuChart | null>(null);

  const handleCalculate = useCallback((birthDate: string, birthTime: string, gender: 'M' | 'F') => {
    const result = calculateSajuChart(birthDate, birthTime, gender);
    setChart(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    setChart(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-ink-900 text-white relative overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0 opacity-15" style={{ backgroundImage: 'url(/images/saju-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-ink-900/90 via-ink-900/70 to-ink-900" />

      {/* Decorative circles */}
      <div className="fixed top-20 -left-32 w-64 h-64 rounded-full bg-saju-700/10 blur-3xl anim-pulse" />
      <div className="fixed bottom-20 -right-32 w-80 h-80 rounded-full bg-gold-600/8 blur-3xl anim-pulse delay-3" />

      {/* Content */}
      <div className="relative z-10">
        {chart ? (
          <SajuResults chart={chart} onBack={handleBack} />
        ) : (
          <InputForm onCalculate={handleCalculate} />
        )}
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 border-t border-saju-950/50 no-print">
        <p className="text-saju-800 text-xs font-sans">
          사주팔자 · Los Cuatro Pilares del Destino Coreano
        </p>
        <p className="text-saju-900 text-[10px] font-sans mt-1">
          Basado en el ciclo sexagenario, los Cinco Elementos y la tradición del Saju coreano.
        </p>
      </footer>
    </div>
  );
}
