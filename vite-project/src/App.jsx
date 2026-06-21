import React, { useState } from 'react';
import { PiBellSimpleDuotone, PiBellSimpleSlashDuotone } from "react-icons/pi";
import { TbUser, TbCode, TbEye, TbEyeOff, TbMoon, TbSun } from "react-icons/tb";

function App() {
  const [value, setValue] = useState('');
  const [thema, setThema] = useState(true); // true = dark
  const [show, setShow] = useState(false);
  const [bel, setBel] = useState(false);
  const [codeVisible, setCodeVisible] = useState(false);
  const [code, setCode] = useState(`const greet = (name) => {
  return \`Salom, \${name}!\`;
};

const [value, setValue] = useState('');
console.log(greet(value));`);

  const isDark = thema;

  return (
    <div
      className={`min-h-screen relative overflow-hidden flex items-center justify-center p-6 transition-colors duration-500 ${
        isDark
          ? 'bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]'
          : 'bg-gradient-to-br from-indigo-100 via-blue-50 to-emerald-50'
      }`}
    >
      {/* Floating gradient orbs */}
      <div className={`absolute w-72 h-72 rounded-full blur-3xl opacity-30 -top-20 -left-20 animate-pulse ${isDark ? 'bg-purple-600' : 'bg-purple-400/40'}`} />
      <div className={`absolute w-52 h-52 rounded-full blur-3xl opacity-30 -bottom-16 -right-10 animate-pulse [animation-delay:1s] ${isDark ? 'bg-cyan-400' : 'bg-cyan-400/40'}`} />
      <div className={`absolute w-40 h-40 rounded-full blur-3xl opacity-25 bottom-24 left-1/3 animate-pulse [animation-delay:2s] ${isDark ? 'bg-pink-400' : 'bg-pink-400/30'}`} />

      <div className="relative z-10 w-full max-w-md flex flex-col gap-5">

        {/* Header */}
        <div className={`backdrop-blur-xl rounded-3xl border p-6 text-center transition-colors duration-300 ${
          isDark ? 'bg-white/5 border-white/15' : 'bg-white/60 border-indigo-200'
        }`}>
          <h1 className={`text-3xl font-semibold tracking-tight bg-clip-text text-transparent animate-pulse ${
            isDark
              ? 'bg-gradient-to-r from-white via-violet-300 to-blue-300'
              : 'bg-gradient-to-r from-indigo-700 via-violet-600 to-blue-600'
          }`}>
            MyProfile App
          </h1>
          <p className={`text-xs tracking-widest mt-1 ${isDark ? 'text-white/40' : 'text-indigo-900/50'}`}>
            ULTRA PRO EDITION
          </p>
          <p className={`text-sm mt-3 min-h-[20px] ${isDark ? 'text-white/90' : 'text-indigo-950'}`}>
            {value ? (
              <>Salom, <span className="text-violet-400 font-medium">{value}</span>! 👋</>
            ) : (
              'Ismingizni kiriting...'
            )}
          </p>
        </div>

        {/* Inputs card */}
        <div className={`backdrop-blur-xl rounded-3xl border p-5 flex flex-col gap-4 transition-colors duration-300 ${
          isDark ? 'bg-white/5 border-white/15' : 'bg-white/60 border-indigo-200'
        }`}>

          {/* Name input */}
          <div className="relative">
            <TbUser className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-base pointer-events-none ${isDark ? 'text-white/40' : 'text-indigo-950/40'}`} />
            <input
              type="text"
              placeholder="Ismingiz..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className={`w-full rounded-2xl border pl-10 pr-3.5 py-3 text-sm outline-none transition-all duration-300 focus:ring-2 ${
                isDark
                  ? 'bg-white/5 border-white/15 text-white placeholder-white/30 focus:bg-white/10 focus:border-violet-400/60 focus:ring-violet-400/20'
                  : 'bg-white/70 border-indigo-200 text-indigo-950 placeholder-indigo-950/40 focus:border-violet-400 focus:ring-violet-300/30'
              }`}
            />
          </div>

          {/* Code field - now fully editable */}
          <div className="relative">
            <TbCode className={`absolute left-3.5 top-3.5 text-base pointer-events-none z-10 ${isDark ? 'text-white/40' : 'text-indigo-950/40'}`} />
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Kodingizni shu yerga yozing..."
              rows={6}
              spellCheck="false"
              className={`w-full rounded-2xl border pl-10 pr-20 py-3 text-xs font-mono leading-relaxed outline-none resize-y transition-[filter] duration-300 focus:ring-2 ${
                codeVisible ? 'blur-0' : 'blur-sm'
              } ${
                isDark
                  ? 'bg-black/30 border-white/10 text-sky-300 placeholder-white/20 focus:border-violet-400/60 focus:ring-violet-400/20'
                  : 'bg-indigo-50/80 border-indigo-200 text-blue-800 placeholder-indigo-950/30 focus:border-violet-400 focus:ring-violet-300/30'
              }`}
            />
            <button
              type="button"
              onClick={() => setCodeVisible(!codeVisible)}
              aria-label="Kodni ko'rsatish yoki yashirish"
              className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs transition-all duration-200 ${
                isDark
                  ? 'bg-white/10 border-white/15 text-white/60 hover:bg-white/20 hover:text-white'
                  : 'bg-indigo-500/10 border-indigo-300 text-indigo-700 hover:bg-indigo-500/20'
              }`}
            >
              {codeVisible ? <TbEyeOff className="text-sm" /> : <TbEye className="text-sm" />}
              <span>{codeVisible ? 'Yashirish' : "Ko'rish"}</span>
            </button>
          </div>
        </div>

        {/* Theme + show toggles */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setThema(!thema)}
            className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-medium transition-all duration-200 active:scale-95 ${
              isDark
                ? 'bg-indigo-500/20 border-white/15 text-violet-300'
                : 'bg-amber-400/15 border-amber-300/40 text-amber-600'
            }`}
          >
            {isDark ? <TbMoon className="text-base" /> : <TbSun className="text-base" />}
            <span>{isDark ? 'Dark' : 'Light'}</span>
          </button>

          <button
            onClick={() => setShow(!show)}
            className={`flex items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-medium transition-all duration-200 active:scale-95 ${
              isDark
                ? 'bg-teal-500/15 border-teal-300/25 text-teal-300'
                : 'bg-teal-400/15 border-teal-400/40 text-teal-700'
            }`}
          >
            {show ? <TbEye className="text-base" /> : <TbEyeOff className="text-base" />}
            <span>{show ? "Ko'rinmoqda" : 'Yashirin'}</span>
          </button>
        </div>

        {/* Reveal panel */}
        {show && (
          <div className={`rounded-3xl border p-4 flex items-center gap-3 animate-[fadeIn_0.3s_ease] ${
            isDark ? 'bg-white/5 border-white/10' : 'bg-white/70 border-indigo-200'
          }`}>
            <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-xl bg-gradient-to-br from-violet-600 to-blue-400 animate-spin [animation-duration:8s]">
              👋
            </div>
            <div className={`text-sm leading-relaxed ${isDark ? 'text-white/85' : 'text-indigo-950'}`}>
              <strong className="text-violet-400 font-medium block">Men seni ko'ryapman!</strong>
              <p>Salom, dunyo! Bu maxfiy panel edi 🚀</p>
              <span className="text-xs text-violet-400/80">Tailwind CSS bilan yaratildi</span>
            </div>
          </div>
        )}

        {/* Bell toggle */}
        <button
          onClick={() => setBel(!bel)}
          className={`relative flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200 active:scale-95 ${
            bel
              ? 'bg-orange-500/30 border-orange-400/40 text-orange-200'
              : isDark
                ? 'bg-orange-500/15 border-orange-400/25 text-orange-400'
                : 'bg-orange-400/15 border-orange-400/40 text-orange-700'
          }`}
        >
          {bel ? <PiBellSimpleDuotone className="text-base" /> : <PiBellSimpleSlashDuotone className="text-base" />}
          <span>{bel ? "Bildirishnoma o'chirish" : 'Bildirishnoma yoqish'}</span>
          {bel && (
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-orange-500 animate-ping" />
          )}
        </button>

      </div>
    </div>
  );
}

export default App;