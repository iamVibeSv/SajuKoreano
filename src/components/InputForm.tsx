import { useState } from 'react';
import { Calendar, Clock, User, ChevronRight, Info, Sparkles } from 'lucide-react';

interface Props {
  onCalculate: (birthDate: string, birthTime: string, gender: 'M' | 'F') => void;
}

export default function InputForm({ onCalculate }: Props) {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [gender, setGender] = useState<'M' | 'F'>('M');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!birthDate) e.birthDate = 'Selecciona tu fecha de nacimiento';
    if (!birthTime) e.birthTime = 'Ingresa tu hora de nacimiento';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) onCalculate(birthDate, birthTime, gender);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-10 anim-fade-in-up">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-saju-700 to-saju-500 shadow-lg shadow-saju-700/30 mb-5">
            <span className="text-3xl">☯</span>
          </div>
          <h1 className="font-serif-kr text-4xl md:text-5xl font-bold gold-text mb-2 tracking-tight">
            사주 · Saju
          </h1>
          <p className="text-lg font-serif-kr text-saju-400 italic">
            Los Cuatro Pilares del Destino Coreano
          </p>
          <p className="text-sm text-saju-600 font-sans mt-2 max-w-md mx-auto leading-relaxed">
            Descubre tu carta natal según la milenaria tradición coreana del Saju Palja (사주팔자).
            Conoce tu identidad, carrera, amor, salud y ciclos de vida.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 space-y-5 anim-fade-in-up delay-2">
          <h2 className="font-serif-kr text-xl text-white text-center font-semibold mb-1">
            Ingresa tus datos de nacimiento
          </h2>

          {/* Gender */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-saju-300 font-sans text-sm font-medium">
              <User className="w-4 h-4" /> Género
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['M', 'F'] as const).map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2.5 rounded-xl font-sans text-sm font-medium transition-all ${
                    gender === g
                      ? 'bg-saju-600 text-white shadow-lg shadow-saju-600/30'
                      : 'bg-ink-700 text-saju-400 hover:bg-ink-600'
                  }`}
                >
                  {g === 'M' ? '♂ Masculino' : '♀ Femenino'}
                </button>
              ))}
            </div>
            <p className="text-saju-700 text-xs font-sans">
              El género determina la dirección de los Ciclos de Suerte (대운)
            </p>
          </div>

          {/* Birth Date */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-saju-300 font-sans text-sm font-medium">
              <Calendar className="w-4 h-4" /> Fecha de Nacimiento
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={e => setBirthDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 bg-ink-800 border border-saju-900 rounded-xl text-white focus:outline-none focus:border-saju-500 focus:ring-2 focus:ring-saju-500/20 transition-all font-sans [color-scheme:dark]"
            />
            {errors.birthDate && <p className="text-red-400 text-xs flex items-center gap-1"><Info className="w-3 h-3" />{errors.birthDate}</p>}
          </div>

          {/* Birth Time */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-saju-300 font-sans text-sm font-medium">
              <Clock className="w-4 h-4" /> Hora de Nacimiento
            </label>
            <input
              type="time"
              value={birthTime}
              onChange={e => setBirthTime(e.target.value)}
              className="w-full px-4 py-3 bg-ink-800 border border-saju-900 rounded-xl text-white focus:outline-none focus:border-saju-500 focus:ring-2 focus:ring-saju-500/20 transition-all font-sans [color-scheme:dark]"
            />
            {errors.birthTime && <p className="text-red-400 text-xs flex items-center gap-1"><Info className="w-3 h-3" />{errors.birthTime}</p>}
            <p className="text-saju-700 text-xs font-sans">
              La hora determina el Pilar de la Hora (시주). Si no la conoces, usa 12:00.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-saju-700 via-saju-600 to-saju-700 hover:from-saju-600 hover:via-saju-500 hover:to-saju-600 text-white font-serif-kr font-semibold text-lg rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-saju-900/50 active:scale-[0.98]"
          >
            <Sparkles className="w-5 h-5 text-gold-400" />
            Revelar Mi Saju
            <ChevronRight className="w-5 h-5" />
          </button>
        </form>

        {/* Info */}
        <div className="mt-6 text-center anim-fade-in-up delay-4">
          <p className="text-saju-700 text-xs font-sans leading-relaxed max-w-md mx-auto">
            ☯ Este análisis incluye: Cuatro Pilares, Day Master, Diez Dioses (십성),
            Balance de Cinco Elementos, Yin-Yang, Ciclos de Suerte (대운),
            Estrellas Especiales (신살), Interacciones de Ramas y mucho más.
          </p>
        </div>
      </div>
    </div>
  );
}
