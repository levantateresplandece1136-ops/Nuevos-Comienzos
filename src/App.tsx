import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Shield, Sword, Flame, Book, Send, Play, Sun, CheckCircle2, AlertTriangle } from 'lucide-react';

type ScreenProps = {
  onNext: () => void;
  onGoTo: (n: number) => void;
  onSpeak?: (text: string, rate?: number, pitch?: number) => void;
};

// --- Screens ---

const Screen1 = ({ onNext }: ScreenProps) => (
  <div className="flex flex-col items-center justify-center min-h-[600px] text-center space-y-8">
    <div className="font-mono text-xs text-gray-500 animate-pulse">
      [ SYSTEM_INITIALIZING... ] [ ENCRYPTED_LINK_ESTABLISHED ]
    </div>
    <h1 className="text-4xl md:text-6xl font-serif-display glitch tracking-widest uppercase" data-text="Protocolo: Nuevos Comienzos">
      Protocolo: Nuevos Comienzos
    </h1>
    <p className="text-xl text-gray-400 font-serif-body italic">
      "Sobrevive al colapso... o renace."
    </p>
    <div className="relative">
      <div className="absolute inset-0 bg-alert/20 rounded-full animate-ping scale-150" />
      <div className="bg-alert p-6 rounded-full relative">
        <Phone className="w-12 h-12 text-white animate-bounce" />
      </div>
    </div>
    <p className="font-mono text-alert">Si estás aquí... ya empezó.</p>
    <button 
      onClick={onNext}
      className="bg-alert text-white px-8 py-4 font-mono tracking-widest hover:bg-alert/80 transition-all btn-fill-slide"
    >
      ► RESPONDER LLAMADA
    </button>
  </div>
);

const Screen2 = ({ onNext }: ScreenProps) => (
  <div className="flex flex-col items-center justify-center min-h-[600px] max-w-2xl mx-auto space-y-8">
    <div className="w-full flex justify-between items-center font-mono text-xs text-system">
      <span>LLAMADA EN CURSO — ENCRIPTADA</span>
      <div className="flex space-x-1 items-end h-4">
        {[1, 2, 3, 4, 5].map(i => (
          <motion.div 
            key={i}
            animate={{ height: [4, 16, 8, 12, 4] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
            className="w-1 bg-system"
          />
        ))}
      </div>
    </div>
    
    <div className="w-full space-y-4">
      <div className="voice-indicator">
        <div className="voice-dot" id="voice-dot-2" />
        <span id="voice-label-2">toca para escuchar</span>
      </div>

      <div className="space-y-4">
        {[
          { id: 'call-1', text: "Escucha... no tenemos mucho tiempo. Algo colapsó... pero no es afuera... es dentro de las personas.", label: "mensaje de voz 1", duration: "0:08" },
          { id: 'call-2', text: "Ansiedad. Vacío. Miedo. Están consumiendo todo. Si sigues igual... no vas a salir.", label: "mensaje de voz 2", duration: "0:07" },
          { id: 'call-3', text: "Pero si haces exactamente lo que te diga... hay una salida. Confía en el proceso.", label: "mensaje de voz 3", duration: "0:08" }
        ].map((msg, idx) => (
          <div key={msg.id} className="text-center">
            <div 
              id={`audio-${msg.id}`} 
              className="audio-msg" 
              onClick={() => (window as any).playAudioMsg(`audio-${msg.id}`, msg.text)}
            >
              <button id={`btn-${msg.id.split('-').pop()}`} className="play-btn">▶</button>
              <div className="audio-waves">
                {[...Array(10)].map((_, i) => <div key={i} className="wave-bar" />)}
              </div>
              <span className="audio-duration">{msg.duration}</span>
            </div>
            <p className="audio-label">▲ {msg.label}</p>
          </div>
        ))}
      </div>
    </div>

    <button 
      onClick={onNext}
      className="bg-system text-black px-12 py-4 font-mono font-bold tracking-widest hover:bg-system/80 transition-all w-full"
    >
      ► ESTOY DENTRO
    </button>
  </div>
);

const DiagnosticTest = ({ step, onNext }: { step: number, onNext: () => void }) => {
  const questions = [
    {
      q: "Cuando pierdes el control, ¿qué haces?",
      options: [
        "A) Intento arreglar todo yo solo",
        "B) Me paralizo y no puedo actuar",
        "C) Evado con distraiciones",
        "D) Busco a Dios primero"
      ]
    },
    {
      q: "¿Qué sientes más en este momento de tu vida?",
      options: [
        "A) Ansiedad constante que no cede",
        "B) Vacío que nada llena",
        "C) Culpa que me persigue",
        "D) Desconexión de Dios y de todo"
      ]
    },
    {
      q: "Tu vida espiritual hoy es...",
      options: [
        "A) Inexistente, no pienso en eso",
        "B) Inestable, va y viene",
        "C) Superficial, solo en momentos difíciles",
        "D) Dependiente de Dios"
      ]
    }
  ];

  const current = questions[step - 3];
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    setSelected(idx);
    setTimeout(onNext, 600);
  };

  const progress = ((step - 2) / 3) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] max-w-xl mx-auto space-y-8">
      <div className="w-full space-y-2">
        <div className="flex justify-between font-mono text-xs text-gray-500">
          <span>EVALUANDO TU ESTADO...</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1 bg-gray-900 w-full">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-system shadow-[0_0_10px_#00ff88]"
          />
        </div>
      </div>

      <h2 className="text-2xl font-serif-body text-center leading-tight">
        {current.q}
      </h2>

      <div className="grid grid-cols-1 gap-4 w-full">
        {current.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`p-4 text-left border transition-all duration-300 font-serif-body ${
              selected === i 
                ? 'border-system bg-system/10 text-system' 
                : 'border-gray-800 hover:border-gray-600 bg-dark-gray'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

const Screen6 = ({ onNext, onSpeak }: ScreenProps) => {
  const messages = [
    "📡 Análisis completado...",
    "⚠ Nivel de riesgo: ALTO — No estás en peligro de colapsar... ya estás dentro del colapso.",
    "Pero algo más detecté... Aún hay señal. Aún puedes salir. ↗",
    "El problema no es lo que sientes... es lo que crees cuando lo sientes."
  ];

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < messages.length) {
      const timer = setTimeout(() => {
        const nextIdx = visibleCount;
        setVisibleCount(prev => prev + 1);
        if (onSpeak) onSpeak(messages[nextIdx], 1.0, 0.9);
      }, 1500); // Increased delay for better readability and speech
      return () => clearTimeout(timer);
    }
  }, [visibleCount, onSpeak, messages]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="flex flex-col min-h-[600px] max-w-md mx-auto bg-dark-gray border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
      {/* WhatsApp Header */}
      <div className="bg-[#1f2c34] p-4 flex items-center space-x-3 border-b border-gray-700">
        <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
          <Shield className="text-white w-6 h-6" />
        </div>
        <div>
          <div className="font-bold text-sm">Sistema: Protocolo NC</div>
          <div className="text-xs text-system flex items-center">
            <span className="w-2 h-2 bg-system rounded-full mr-1 animate-pulse" /> en línea
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-[#0b141a]">
        {messages.slice(0, visibleCount).map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            className="bg-[#202c33] p-3 rounded-lg rounded-tl-none max-w-[85%] text-sm text-gray-200 shadow-sm"
          >
            {msg}
          </motion.div>
        ))}
      </div>

      {/* Input Area */}
      {visibleCount === messages.length && (
        <motion.div 
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="p-4 bg-[#1f2c34] flex flex-col space-y-2"
        >
          <button 
            onClick={onNext}
            className="w-full bg-gray-700 text-white py-3 rounded-lg text-sm hover:bg-gray-600 transition-colors"
          >
            No entiendo...
          </button>
          <button 
            onClick={onNext}
            className="w-full bg-system text-black py-3 rounded-lg text-sm font-bold hover:bg-system/80 transition-colors flex items-center justify-center"
          >
            Explícame ↗
          </button>
        </motion.div>
      )}
    </div>
  );
};

const Screen7 = ({ onNext }: ScreenProps) => {
  const [feedback, setFeedback] = useState<{ id: number; msg: string; type: 'error' | 'success' } | null>(null);

  const routes = [
    { id: 1, title: "⚙ CONTROL TOTAL", desc: "Resolver todo por fuerza propia", correct: false },
    { id: 2, title: "◎ RENDICIÓN A DIOS", desc: "El único camino real", correct: true },
    { id: 3, title: "🌫 EVASIÓN", desc: "Ignorar lo que duele", correct: false },
    { id: 4, title: "⚡ SOLUCIONES RÁPIDAS", desc: "Buscar salidas temporales", correct: false },
  ];

  const handleRoute = (route: typeof routes[0]) => {
    if (route.correct) {
      setFeedback({ id: route.id, msg: "✓ Ruta correcta detectada. Avanzando...", type: 'success' });
      setTimeout(onNext, 1200);
    } else {
      setFeedback({ id: route.id, msg: "⚠ Esta ruta lleva al agotamiento... intenta de nuevo.", type: 'error' });
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] max-w-3xl mx-auto space-y-8 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-serif-display uppercase tracking-widest">Elige tu ruta — Con Honestidad</h2>
        <p className="italic text-gray-400 font-serif-body">"Cada ruta lleva a un destino diferente."</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {routes.map((r) => (
          <button
            key={r.id}
            onClick={() => handleRoute(r)}
            className={`p-6 border-2 text-left transition-all duration-300 relative ${
              feedback?.id === r.id
                ? feedback.type === 'success' 
                  ? 'border-gold bg-gold/10' 
                  : 'border-alert bg-alert/10 shake'
                : 'border-gray-800 hover:border-gray-600 bg-dark-gray'
            }`}
          >
            <div className={`font-mono text-lg mb-2 ${feedback?.id === r.id && feedback.type === 'success' ? 'text-gold' : ''}`}>
              {r.title}
            </div>
            <div className="text-sm text-gray-400">{r.desc}</div>
            {feedback?.id === r.id && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`absolute bottom-2 right-4 text-[10px] font-mono ${feedback.type === 'success' ? 'text-system' : 'text-alert'}`}
              >
                {feedback.msg}
              </motion.div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

const Screen8 = ({ onNext }: ScreenProps) => {
  const weapons = [
    { icon: Shield, title: "VERDAD", desc: "Combate las mentiras que te atan" },
    { icon: Sword, title: "FE", desc: "Combate el miedo paralizante" },
    { icon: Flame, title: "ESPERANZA", desc: "Combate la desesperación" },
    { icon: Book, title: "DIRECCIÓN", desc: "Evita la confusión total" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] max-w-3xl mx-auto space-y-12 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-serif-display uppercase tracking-widest text-system">Recursos Adquiridos</h2>
        <p className="text-gray-400 font-serif-body">"Esto no es información... es supervivencia."</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {weapons.map((w, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex items-center space-x-4 p-6 bg-dark-gray border border-gray-800 rounded-lg"
          >
            <div className="p-3 bg-system/10 rounded-full">
              <w.icon className="w-8 h-8 text-system" />
            </div>
            <div className="text-left">
              <div className="font-mono text-lg text-white">{w.title}</div>
              <div className="text-sm text-gray-500 italic">"{w.desc}"</div>
            </div>
          </motion.div>
        ))}
      </div>

      <button 
        onClick={onNext}
        className="bg-system text-black px-12 py-4 font-mono font-bold tracking-widest hover:bg-system/80 transition-all"
      >
        ► CONTINUAR MISIÓN
      </button>
    </div>
  );
};

const Screen9 = ({ onNext }: ScreenProps) => {
  const crisisAudios = [
    { id: 'crisis-1', text: "Pensé que podía solo... pero mientras más luchaba... peor era.", label: "fragmento 1" },
    { id: 'crisis-2', text: "No es afuera... soy yo... hay algo roto en mí que no logro arreglar.", label: "fragmento 2" },
    { id: 'crisis-3', text: "Necesito ayuda... pero no sé a quién llamar... ya no confío ni en mí mismo.", label: "fragmento 3" }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] max-w-2xl mx-auto space-y-8">
      <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Videollamada Entrante — ID Desconocido</h2>
      
      <div className="relative w-full aspect-video bg-dark-gray border-2 border-gray-800 overflow-hidden flex items-center justify-center">
        {/* Static Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-gradient-to-b from-transparent via-white/10 to-transparent animate-pulse" />
        
        <div className="text-center space-y-6 z-10">
          <div className="w-24 h-24 bg-gray-800 rounded-full mx-auto flex items-center justify-center opacity-50">
            <Shield className="w-12 h-12 text-gray-600" />
          </div>
          <div className="absolute bottom-4 left-4 font-mono text-[10px] text-alert flex items-center">
            <AlertTriangle className="w-3 h-3 mr-1" /> CONEXIÓN INESTABLE — SEÑAL: 12%
          </div>
        </div>
      </div>

      <div className="w-full space-y-4">
        {crisisAudios.map((msg, idx) => (
          <div key={msg.id}>
            <div 
              id={msg.id} 
              className="crisis-audio-bubble" 
              onClick={() => (window as any).playCrisisAudio(msg.id, msg.text)}
            >
              <button id={`crisis-btn-${msg.id.split('-').pop()}`} className="crisis-play">▶</button>
              <div className="crisis-waves">
                {[...Array(10)].map((_, i) => <div key={i} className="crisis-wave" />)}
              </div>
              <span className="text-[0.65rem] color-[#444]">0:04</span>
            </div>
            <p className="audio-label text-center text-[#333]">▲ {msg.label}</p>
          </div>
        ))}
      </div>

      <motion.button 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onNext}
        className="bg-white text-black px-12 py-4 font-mono font-bold tracking-widest hover:bg-gray-200 transition-all w-full"
      >
        ► CONTINUAR
      </motion.button>
    </div>
  );
};

const Screen10 = ({ onNext }: ScreenProps) => {
  const videos = [
    { user: "@maria_sin_paz", caption: "\"Todo está bien\" — lo que digo mientras me caigo por dentro...", views: "847K", alert: "⚠ ERROR DE SISTEMA: La negación no es una salida. Estás consumiendo tus reservas de paz." },
    { user: "@ansiedadx3", caption: "Las 3am cuando tu mente no para y no sabes por qué lloras", views: "2.1M", alert: "⚠ ALERTA DE COLAPSO: El insomnio es el síntoma, el vacío es la causa." },
    { user: "@yo_encontre_la_salida", caption: "Encontré la salida... pero no era lo que esperaba", views: "1.5M", special: true },
  ];

  const handlePlay = (v: typeof videos[0]) => {
    if (v.special) {
      onNext();
    } else {
      alert(v.alert);
    }
  };

  return (
    <div className="flex flex-col min-h-[600px] max-w-md mx-auto bg-black border-x border-gray-800 relative">
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tighter italic">TikTok</div>
        <div className="font-mono text-xs text-gray-500">@elcolapso.real</div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {videos.map((v, i) => (
          <div 
            key={i}
            onClick={() => handlePlay(v)}
            className={`relative aspect-[9/16] bg-dark-gray rounded-lg overflow-hidden border cursor-pointer group ${v.special ? 'border-gold shadow-[0_0_15px_rgba(212,168,85,0.3)]' : 'border-gray-800'}`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className={`w-16 h-16 ${v.special ? 'text-gold' : 'text-white'}`} fill="currentColor" />
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 space-y-1">
              <div className="font-bold text-sm">{v.user}</div>
              <div className="text-xs text-gray-300 line-clamp-2">{v.caption}</div>
              <div className="text-[10px] text-gray-500">{v.views} vistas</div>
            </div>

            {v.special && (
              <div className="absolute top-4 left-0 w-1 h-12 bg-gold shadow-[0_0_10px_#d4a855]" />
            )}
          </div>
        ))}
      </div>

      <div className="p-4 text-center font-mono text-[10px] text-gold animate-bounce">
        ▲ TOCA EL ÚLTIMO VIDEO
      </div>
    </div>
  );
};

const Screen11 = ({ onNext }: ScreenProps) => {
  const [attempts, setAttempts] = useState(0);
  const [states, setStates] = useState<Record<number, 'normal' | 'crumble' | 'success'>>({});

  const options = [
    { id: 1, title: "DISTRACCIÓN", correct: false, msg: "Se derrumbó." },
    { id: 2, title: "LOGROS", correct: false, msg: "No es suficiente." },
    { id: 3, title: "CRISTO", correct: true, msg: "✦ Solo esto permanece cuando todo lo demás cae." },
    { id: 4, title: "PERSONAS", correct: false, msg: "Este también cedió..." },
  ];

  const handleSelect = (opt: typeof options[0]) => {
    if (opt.correct) {
      setStates(prev => ({ ...prev, [opt.id]: 'success' }));
      setTimeout(onNext, 1500);
    } else {
      setStates(prev => ({ ...prev, [opt.id]: 'crumble' }));
      setAttempts(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] max-w-3xl mx-auto space-y-8 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-serif-display uppercase tracking-widest">Necesitas un Refugio</h2>
        <p className="italic text-gray-400 font-serif-body">"Solo uno permanece cuando todo lo demás cae..."</p>
      </div>

      <div className="grid grid-cols-2 gap-6 w-full">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => handleSelect(opt)}
            disabled={states[opt.id] === 'crumble' || states[opt.id] === 'success'}
            className={`aspect-square flex flex-col items-center justify-center p-6 border-2 transition-all duration-500 ${
              states[opt.id] === 'success'
                ? 'border-gold bg-gold/10 text-gold scale-105 z-10'
                : states[opt.id] === 'crumble'
                ? 'border-alert opacity-30 scale-95 translate-y-2'
                : 'border-gray-800 hover:border-gray-600 bg-dark-gray'
            }`}
          >
            <div className="font-serif-display text-xl tracking-widest">{opt.title}</div>
            {states[opt.id] && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] mt-4 font-mono uppercase"
              >
                {opt.msg}
              </motion.div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

const Screen12 = ({ onNext }: ScreenProps) => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleChoice = (type: string) => {
    if (type === 'god') {
      setTimeout(onNext, 400);
    } else {
      setLoading(type);
      setTimeout(onNext, 2000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] max-w-2xl mx-auto space-y-12 text-center">
      <div className="space-y-6">
        <h2 className="text-4xl font-serif-display text-alert glitch" data-text="TODO LO DEMÁS FALLÓ">TODO LO DEMÁS FALLÓ</h2>
        <div className="bg-dark-gray p-8 border border-gray-900 italic font-serif-body text-xl text-gray-300 leading-relaxed">
          "Te quedas solo... sin control... sin respuestas... sin salidas visibles."
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      <div className="space-y-8 w-full">
        <h3 className="text-2xl font-serif-display tracking-widest">¿En quién confías realmente?</h3>
        <div className="flex flex-col space-y-4">
          <button 
            disabled={!!loading}
            onClick={() => handleChoice('self')}
            className={`p-4 border border-gray-800 font-serif-body hover:bg-white/5 transition-all ${loading === 'self' ? 'opacity-50 cursor-wait' : ''}`}
          >
            {loading === 'self' ? '[ BLOQUEADO... REDIRIGIENDO ]' : 'En mí mismo / en lo que pueda hacer'}
          </button>
          <button 
            disabled={!!loading}
            onClick={() => handleChoice('people')}
            className={`p-4 border border-gray-800 font-serif-body hover:bg-white/5 transition-all ${loading === 'people' ? 'opacity-50 cursor-wait' : ''}`}
          >
            {loading === 'people' ? '[ BLOQUEADO... REDIRIGIENDO ]' : 'En las personas que me rodean'}
          </button>
          <button 
            disabled={!!loading}
            onClick={() => handleChoice('god')}
            className="p-4 border border-gold text-gold font-serif-body hover:bg-gold/10 transition-all"
          >
            En Dios... aunque no lo entienda
          </button>
        </div>
      </div>
    </div>
  );
};

const Screen13 = ({ onNext }: ScreenProps) => (
  <div className="flex flex-col items-center justify-center min-h-[600px] bg-white text-black p-8 text-center space-y-12">
    <div className="w-24 h-1 bg-gold" />
    <div className="font-mono text-xs tracking-[0.5em] text-gray-400">TRANSMISIÓN FINAL</div>
    
    <div className="space-y-8 max-w-lg">
      <p className="text-2xl font-serif-body leading-relaxed">
        "Esto nunca fue un apocalipsis externo..."
      </p>
      <p className="text-2xl font-serif-body leading-relaxed font-bold">
        "Era tu alma evidenciando su necesidad."
      </p>
    </div>

    <div className="space-y-4">
      <h2 className="text-3xl font-serif-display text-gold">"No necesitas sobrevivir. Necesitas nacer de nuevo."</h2>
      <p className="font-mono text-sm text-gray-500">— Juan 3:3</p>
    </div>

    <button 
      onClick={onNext}
      className="bg-black text-white px-16 py-4 font-mono tracking-widest hover:bg-gray-900 transition-all"
    >
      ► CONTINUAR
    </button>
  </div>
);

const Screen14 = ({ onNext }: ScreenProps) => (
  <div className="flex flex-col items-center justify-center min-h-[600px] bg-gradient-to-b from-[#0a0a0a] via-[#1a1a2e] to-[#2e1a1a] p-8 text-center space-y-12">
    <motion.div
      animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.1, 1] }}
      transition={{ repeat: Infinity, duration: 4 }}
    >
      <Sun className="w-32 h-32 text-gold/30" />
    </motion.div>

    <div className="space-y-6 italic font-serif-body text-xl text-gold">
      <p>"Existe un lugar... no físico... un estado... una vida nueva..."</p>
      <p>"Donde lo viejo termina."</p>
      <p>"Y lo nuevo comienza."</p>
    </div>

    <h1 className="text-5xl md:text-7xl font-serif-display text-gold tracking-[0.2em] uppercase">Nuevos Comienzos</h1>

    <button 
      onClick={onNext}
      className="border-2 border-gold text-gold px-12 py-4 font-mono font-bold tracking-widest hover:bg-gold/10 transition-all"
    >
      ► QUIERO SABER MÁS
    </button>
  </div>
);

const Screen15 = () => {
  return (
    <div className="flex flex-col items-center min-h-[600px] bg-[#f5f0e8] text-black p-8 max-w-4xl mx-auto space-y-12">
      <div className="bg-gold/20 text-gold px-4 py-1 rounded-full text-xs font-mono font-bold border border-gold/30">
        Tu perfil: Restauración Profunda
      </div>

      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-serif-display leading-tight">
          "No es el final de tu historia.<br/>Es el inicio correcto."
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
        {/* Ebook Visual */}
        <div className="aspect-[3/4] bg-gradient-to-br from-black to-gray-800 rounded-lg shadow-2xl border-4 border-gold p-8 flex flex-col justify-center text-center space-y-6 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
          <h3 className="text-3xl font-serif-display text-gold tracking-widest">NUEVOS COMIENZOS</h3>
          <div className="w-12 h-px bg-gold mx-auto" />
          <p className="text-sm font-serif-body italic">"Un viaje al lugar que transforma"</p>
        </div>

        {/* Benefits & CTA */}
        <div className="space-y-8">
          <div className="space-y-4">
            {[
              "Cómo salir de la crisis espiritual",
              "Renovar tu mente desde la verdad",
              "Construir una fe real y estable",
              "Caminar con propósito desde hoy"
            ].map((b, i) => (
              <div key={i} className="flex items-center space-x-3 border-l-4 border-gold pl-4 py-2 bg-white/50">
                <CheckCircle2 className="w-5 h-5 text-gold" />
                <span className="font-serif-body font-bold">{b}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="text-4xl font-serif-display text-black">$97 MXN</div>
            <div className="text-xs font-mono text-gray-500">Acceso inmediato · PDF + Audio</div>
          </div>

          <button 
            className="w-full bg-black text-white py-6 rounded-lg font-serif-display text-xl tracking-widest hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center space-x-3"
          >
            <span>✦ QUIERO COMENZAR DE NUEVO</span>
          </button>
          
          <p className="text-center italic font-serif-body text-gray-600 text-sm">
            "Muchos están tratando de sobrevivir a su vida... cuando Dios los está llamando a empezar una nueva."
          </p>
        </div>
      </div>

      <div className="w-full pt-12 border-t border-gray-200 flex justify-center">
        <button className="text-xs font-mono text-gray-400 hover:text-black transition-colors">
          UNIRSE A LA COMUNIDAD / MENTORÍA
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  
  // --- Web Audio API Refs ---
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientNodesRef = useRef<AudioNode[]>([]);
  const heartbeatIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentAmbientTypeRef = useRef<string | null>(null);

  const initAudio = useCallback(() => {
    if (audioCtxRef.current) return;
    const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;
    
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    if (ctx.state === 'suspended') ctx.resume();
  }, []);

  const fadeGain = useCallback((gainNode: GainNode, from: number, to: number, duration: number) => {
    if (!audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(from, now);
    gainNode.gain.linearRampToValueAtTime(to, now + duration);
  }, []);

  const stopAmbient = useCallback((fadeDuration = 1.5) => {
    if (!audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    
    ambientNodesRef.current.forEach(node => {
      if (node instanceof OscillatorNode) {
        node.stop(now + fadeDuration);
      }
    });
    
    setTimeout(() => {
      ambientNodesRef.current = [];
    }, fadeDuration * 1000);
    
    currentAmbientTypeRef.current = null;
  }, []);

  const playAmbient = useCallback((type: string) => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    stopAmbient();
    
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    const nodes: AudioNode[] = [];

    if (type === 'tension') {
      // Capa 1 — Drone bajo
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const filter1 = ctx.createBiquadFilter();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(55, ctx.currentTime);
      gain1.gain.setValueAtTime(0.04, ctx.currentTime);
      filter1.type = 'lowpass';
      filter1.frequency.setValueAtTime(200, ctx.currentTime);
      osc1.connect(gain1); gain1.connect(filter1); filter1.connect(master);
      osc1.start();
      nodes.push(osc1, gain1, filter1);

      // Capa 2 — Pulso medio
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      const lfo2 = ctx.createOscillator();
      const lfoGain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(110, ctx.currentTime);
      lfo2.type = 'sine';
      lfo2.frequency.setValueAtTime(0.3, ctx.currentTime);
      lfoGain2.gain.setValueAtTime(0.02, ctx.currentTime);
      gain2.gain.setValueAtTime(0.02, ctx.currentTime);
      lfo2.connect(lfoGain2); lfoGain2.connect(gain2.gain);
      osc2.connect(gain2); gain2.connect(master);
      osc2.start(); lfo2.start();
      nodes.push(osc2, gain2, lfo2, lfoGain2);

      // Capa 3 — Textura alta
      const osc3 = ctx.createOscillator();
      const gain3 = ctx.createGain();
      const filter3 = ctx.createBiquadFilter();
      osc3.type = 'triangle';
      osc3.frequency.setValueAtTime(220, ctx.currentTime);
      gain3.gain.setValueAtTime(0.01, ctx.currentTime);
      filter3.type = 'highpass';
      filter3.frequency.setValueAtTime(180, ctx.currentTime);
      osc3.connect(gain3); gain3.connect(filter3); filter3.connect(master);
      osc3.start();
      nodes.push(osc3, gain3, filter3);

      fadeGain(master, master.gain.value, 0.6, 2);
    } else if (type === 'crisis') {
      // Drone
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const filter1 = ctx.createBiquadFilter();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(40, ctx.currentTime);
      gain1.gain.setValueAtTime(0.06, ctx.currentTime);
      filter1.type = 'lowpass';
      filter1.frequency.setValueAtTime(150, ctx.currentTime);
      osc1.connect(gain1); gain1.connect(filter1); filter1.connect(master);
      osc1.start();
      nodes.push(osc1, gain1, filter1);

      // Pulso
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      const lfo2 = ctx.createOscillator();
      const lfoGain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(80, ctx.currentTime);
      lfo2.type = 'sine';
      lfo2.frequency.setValueAtTime(0.15, ctx.currentTime);
      lfoGain2.gain.setValueAtTime(0.03, ctx.currentTime);
      gain2.gain.setValueAtTime(0.03, ctx.currentTime);
      lfo2.connect(lfoGain2); lfoGain2.connect(gain2.gain);
      osc2.connect(gain2); gain2.connect(master);
      osc2.start(); lfo2.start();
      nodes.push(osc2, gain2, lfo2, lfoGain2);

      // Textura
      const osc3 = ctx.createOscillator();
      const gain3 = ctx.createGain();
      const filter3 = ctx.createBiquadFilter();
      osc3.type = 'triangle';
      osc3.frequency.setValueAtTime(160, ctx.currentTime);
      gain3.gain.setValueAtTime(0.015, ctx.currentTime);
      filter3.type = 'highpass';
      filter3.frequency.setValueAtTime(140, ctx.currentTime);
      osc3.connect(gain3); gain3.connect(filter3); filter3.connect(master);
      osc3.start();
      nodes.push(osc3, gain3, filter3);

      fadeGain(master, master.gain.value, 0.5, 2);
    } else if (type === 'revelation') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(396, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      osc.connect(gain); gain.connect(filter); filter.connect(master);
      osc.start();
      nodes.push(osc, gain, filter);

      fadeGain(master, master.gain.value, 0.3, 3);
    } else if (type === 'dawn') {
      // Capa 1
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(261, ctx.currentTime);
      gain1.gain.setValueAtTime(0.05, ctx.currentTime);
      osc1.connect(gain1); gain1.connect(master);
      osc1.start();
      nodes.push(osc1, gain1);

      // Capa 2
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      const lfo2 = ctx.createOscillator();
      const lfoGain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(329, ctx.currentTime);
      lfo2.type = 'sine';
      lfo2.frequency.setValueAtTime(0.1, ctx.currentTime);
      lfoGain2.gain.setValueAtTime(0.015, ctx.currentTime);
      gain2.gain.setValueAtTime(0.04, ctx.currentTime);
      lfo2.connect(lfoGain2); lfoGain2.connect(gain2.gain);
      osc2.connect(gain2); gain2.connect(master);
      osc2.start(); lfo2.start();
      nodes.push(osc2, gain2, lfo2, lfoGain2);

      fadeGain(master, master.gain.value, 0.35, 3);
    }

    ambientNodesRef.current = nodes;
    currentAmbientTypeRef.current = type;
  }, [fadeGain, stopAmbient]);

  const playGlitch = useCallback(() => {
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 0.8;
    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start();
  }, [isMuted]);

  const startHeartbeat = useCallback(() => {
    if (heartbeatIntervalRef.current) clearInterval(heartbeatIntervalRef.current);
    if (!audioCtxRef.current || isMuted) return;
    const ctx = audioCtxRef.current;
    let bpm = 72;
    
    const beat = () => {
      if (!audioCtxRef.current || isMuted) return;
      const now = ctx.currentTime;
      // Golpe 1
      const o1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      o1.type = 'sine';
      o1.frequency.setValueAtTime(60, now);
      o1.frequency.exponentialRampToValueAtTime(30, now + 0.1);
      g1.gain.setValueAtTime(0.5, now);
      g1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      o1.connect(g1); g1.connect(ctx.destination);
      o1.start(); o1.stop(now + 0.12);
      
      // Golpe 2
      setTimeout(() => {
        if (!audioCtxRef.current || isMuted) return;
        const now2 = ctx.currentTime;
        const o2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        o2.type = 'sine';
        o2.frequency.setValueAtTime(55, now2);
        o2.frequency.exponentialRampToValueAtTime(28, now2 + 0.08);
        g2.gain.setValueAtTime(0.35, now2);
        g2.gain.exponentialRampToValueAtTime(0.001, now2 + 0.1);
        o2.connect(g2); g2.connect(ctx.destination);
        o2.start(); o2.stop(now2 + 0.1);
      }, 180);
    };
    
    beat();
    heartbeatIntervalRef.current = setInterval(() => {
      beat();
      if (bpm < 95) bpm += 0.5;
    }, Math.round(60000 / bpm));
  }, [isMuted]);

  const stopHeartbeat = useCallback(() => {
    if (heartbeatIntervalRef.current) {
      clearInterval(heartbeatIntervalRef.current);
      heartbeatIntervalRef.current = null;
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (!masterGainRef.current) return;
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (newMuted) {
      fadeGain(masterGainRef.current, masterGainRef.current.gain.value, 0, 0.5);
      stopHeartbeat();
    } else {
      fadeGain(masterGainRef.current, 0, 0.5, 0.5);
      if ([9, 11, 12].includes(currentScreen)) startHeartbeat();
    }
  }, [isMuted, fadeGain, stopHeartbeat, startHeartbeat, currentScreen]);

  const next = () => {
    goTo(currentScreen + 1);
  };
  const goTo = (n: number) => {
    initAudio();
    playGlitch();
    stopCurrentAudio();
    stopHeartbeat();

    const ambientMap = {
      tension: [1,2,3,4,5,6,7,8],
      crisis: [9,10,11,12],
      revelation: [13],
      dawn: [14,15]
    };

    let targetType = null;
    for (const [type, screens] of Object.entries(ambientMap)) {
      if (screens.includes(n)) {
        targetType = type;
        break;
      }
    }

    if (targetType && currentAmbientTypeRef.current !== targetType) {
      playAmbient(targetType);
    }

    if ([9, 11, 12].includes(n)) startHeartbeat();

    setCurrentScreen(n);
  };

  // --- Global TTS & Audio Logic ---
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null);
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);

  const getVoice = useCallback(() => {
    const voices = window.speechSynthesis.getVoices();
    return voices.find(v => v.lang.startsWith('es') && v.name.toLowerCase().includes('google')) ||
           voices.find(v => v.lang.startsWith('es')) ||
           voices[0];
  }, []);

  const stopCurrentAudio = useCallback(() => {
    window.speechSynthesis.cancel();
    if (currentUtterance.current) {
      currentUtterance.current.onend = null;
      currentUtterance.current = null;
    }
    
    // Reset UI state
    const activeElements = document.querySelectorAll('.playing');
    activeElements.forEach(el => el.classList.remove('playing'));
    
    const playButtons = document.querySelectorAll('.play-btn, .crisis-play');
    playButtons.forEach(btn => btn.textContent = '▶');
    
    const waveBars = document.querySelectorAll('.wave-bar, .crisis-wave');
    waveBars.forEach(bar => bar.classList.remove('active'));

    const voiceDot = document.getElementById('voice-dot-2');
    if (voiceDot) voiceDot.classList.remove('active');
    
    const voiceLabel = document.getElementById('voice-label-2');
    if (voiceLabel) voiceLabel.textContent = 'toca para escuchar';

    setCurrentPlayingId(null);
  }, []);

  const animateWaves = useCallback((containerId: string, playing: boolean) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const bars = container.querySelectorAll('.wave-bar, .crisis-wave');
    bars.forEach((bar, i) => {
      if (playing) {
        setTimeout(() => bar.classList.add('active'), i * 30);
      } else {
        bar.classList.remove('active');
      }
    });
  }, []);

  const playAudioMsg = useCallback((id: string, text: string) => {
    if (currentPlayingId === id) {
      stopCurrentAudio();
      return;
    }
    stopCurrentAudio();
    
    const el = document.getElementById(id);
    const btn = document.getElementById(`btn-${id.split('-').pop()}`);
    if (el) el.classList.add('playing');
    if (btn) btn.textContent = '■';
    
    animateWaves(id, true);
    setCurrentPlayingId(id);

    const voiceDot = document.getElementById('voice-dot-2');
    if (voiceDot) voiceDot.classList.add('active');
    const voiceLabel = document.getElementById('voice-label-2');
    if (voiceLabel) voiceLabel.textContent = 'transmitiendo...';

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-MX';
    utter.rate = 0.88;
    utter.pitch = 0.85;
    utter.volume = 1;
    
    currentUtterance.current = utter;

    utter.onend = () => {
      stopCurrentAudio();
    };
    utter.onerror = () => {
      stopCurrentAudio();
    };

    setTimeout(() => {
      utter.voice = getVoice();
      window.speechSynthesis.speak(utter);
    }, 100);
  }, [currentPlayingId, stopCurrentAudio, animateWaves, getVoice]);

  const playCrisisAudio = useCallback((id: string, text: string) => {
    if (currentPlayingId === id) {
      stopCurrentAudio();
      return;
    }
    stopCurrentAudio();
    
    const el = document.getElementById(id);
    const btn = document.getElementById(`crisis-btn-${id.split('-').pop()}`);
    if (el) el.classList.add('playing');
    if (btn) btn.textContent = '■';
    
    animateWaves(id, true);
    setCurrentPlayingId(id);

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-MX';
    utter.rate = 0.82;
    utter.pitch = 0.78;
    utter.volume = 0.9;
    
    currentUtterance.current = utter;

    utter.onend = () => {
      stopCurrentAudio();
    };
    utter.onerror = () => {
      stopCurrentAudio();
    };

    setTimeout(() => {
      utter.voice = getVoice();
      window.speechSynthesis.speak(utter);
    }, 100);
  }, [currentPlayingId, stopCurrentAudio, animateWaves, getVoice]);

  const speak = useCallback((text: string, rate = 0.9, pitch = 0.8) => {
    if (isMuted) return;
    stopCurrentAudio();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = rate;
    utter.pitch = pitch;
    utter.volume = 1.0;
    
    currentUtterance.current = utter;

    setTimeout(() => {
      utter.voice = getVoice();
      window.speechSynthesis.speak(utter);
    }, 100);
  }, [isMuted, stopCurrentAudio, getVoice]);

  // Expose to window for onclick handlers
  useEffect(() => {
    (window as any).playAudioMsg = playAudioMsg;
    (window as any).playCrisisAudio = playCrisisAudio;
    (window as any).stopCurrentAudio = stopCurrentAudio;
    (window as any).getVoice = getVoice;
    (window as any).animateWaves = animateWaves;
    
    window.speechSynthesis.onvoiceschanged = () => {};
    
    return () => {
      stopCurrentAudio();
    };
  }, [playAudioMsg, playCrisisAudio, stopCurrentAudio, getVoice, animateWaves]);

  return (
    <div className="relative min-h-screen selection:bg-gold selection:text-black">
      {/* Global Scanline Effect */}
      {currentScreen < 13 && <div className="scanline" />}

      {/* Mute Button */}
      <button 
        id="mute-btn" 
        onClick={toggleMute} 
        style={{
          position: 'fixed',
          bottom: '1rem', 
          right: '1rem',
          background: 'transparent',
          border: '1px solid #222',
          color: isMuted ? '#333' : '#444',
          fontFamily: '"Share Tech Mono", monospace',
          fontSize: '0.65rem',
          padding: '0.4rem 0.7rem',
          cursor: 'pointer',
          letterSpacing: '0.1em',
          zIndex: 100,
          transition: 'all 0.2s',
        }}
      >
        ♪ {isMuted ? 'OFF' : 'ON'}
      </button>

      {/* Phase Indicator */}
      <div className="fixed top-4 right-4 z-50 font-mono text-[10px] text-gray-500 tracking-widest">
        FASE_{currentScreen.toString().padStart(2, '0')} / 15
      </div>

      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {currentScreen === 1 && <Screen1 onNext={next} onGoTo={goTo} />}
            {currentScreen === 2 && <Screen2 onNext={next} onGoTo={goTo} />}
            {(currentScreen >= 3 && currentScreen <= 5) && (
              <DiagnosticTest step={currentScreen} onNext={next} />
            )}
            {currentScreen === 6 && <Screen6 onNext={next} onGoTo={goTo} onSpeak={speak} />}
            {currentScreen === 7 && <Screen7 onNext={next} onGoTo={goTo} />}
            {currentScreen === 8 && <Screen8 onNext={next} onGoTo={goTo} />}
            {currentScreen === 9 && <Screen9 onNext={next} onGoTo={goTo} />}
            {currentScreen === 10 && <Screen10 onNext={next} onGoTo={goTo} />}
            {currentScreen === 11 && <Screen11 onNext={next} onGoTo={goTo} />}
            {currentScreen === 12 && <Screen12 onNext={next} onGoTo={goTo} />}
            {currentScreen === 13 && <Screen13 onNext={next} onGoTo={goTo} />}
            {currentScreen === 14 && <Screen14 onNext={next} onGoTo={goTo} />}
            {currentScreen === 15 && <Screen15 />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Background specific for screen 14 */}
      {currentScreen === 14 && (
        <div className="fixed inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#1a1a2e] to-[#2e1a1a] -z-20" />
      )}
      {/* Background specific for screen 15 */}
      {currentScreen === 15 && (
        <div className="fixed inset-0 bg-[#f5f0e8] -z-20" />
      )}
    </div>
  );
}
