import React, { useState, useEffect, useRef } from 'react';
import { 
  Copy, Eye, EyeOff, Plus, LogOut, Search, Check, 
  Loader2, X, Trash2, Globe, StickyNote, User, Key, ShieldCheck,
  Users, Building2, Lock, LockKeyhole, Activity, ShieldAlert, 
  RefreshCw, Share2, Link, QrCode, Timer, Shield, AlertTriangle, 
  ArrowRight, FolderClosed, Layout, CheckCircle2, 
  FileSpreadsheet, MessageCircle, AlertOctagon, HelpCircle, 
  Play, ChevronRight, Zap, Fingerprint, Server, FileKey
} from 'lucide-react';

// ==========================================
// 0. ASSETS & ICONS
// ==========================================
const GoogleLogo = () => (<svg viewBox="0 0 24 24" className="w-full h-full"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>);
const TikTokLogo = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-black"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>);
const MetaLogo = () => (<svg viewBox="0 0 24 24" fill="#0668E1" className="w-full h-full"><path d="M16.92 6A6.24 6.24 0 0 0 12 8.68 6.24 6.24 0 0 0 7.08 6a6.11 6.11 0 0 0-6.07 6 5.8 5.8 0 0 0 1.66 4 6.43 6.43 0 0 0 4.6 1.93A6.23 6.23 0 0 0 12 15.34a6.23 6.23 0 0 0 4.73 2.59A6.43 6.43 0 0 0 21.33 16 5.8 5.8 0 0 0 23 12a6.11 6.11 0 0 0-6.08-6zm-9.84 9.17a3.4 3.4 0 0 1-2.92-1.61A3.23 3.23 0 0 1 3.5 12a3.23 3.23 0 0 1 .66-2.06 3.4 3.4 0 0 1 2.92-1.61 3.56 3.56 0 0 1 2.92 1.55 5.2 5.2 0 0 1 .74 2.12 5.2 5.2 0 0 1-.74 2.12 3.56 3.56 0 0 1-2.92 1.55zm9.84 0a3.4 3.4 0 0 1-2.92-1.61 5.12 5.12 0 0 1-.74-2.12 5.12 5.12 0 0 1 .74-2.12 3.56 3.56 0 0 1 2.92-1.55 3.4 3.4 0 0 1 2.92 1.61A3.23 3.23 0 0 1 20.5 12a3.23 3.23 0 0 1-.66 2.06 3.4 3.4 0 0 1-2.92 1.61z"/></svg>);
const XLogo = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-black"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>);
const NetflixLogo = () => (<svg viewBox="0 0 24 24" fill="#E50914" className="w-full h-full"><path d="M16.5 22h-3v-8.7L9.2 22H5.5V2h3.3v9l4.4-9h4V22z"/></svg>);

const ServiceIcon = ({ service, className = "w-full h-full" }) => {
  const s = (service || '').toLowerCase();
  if (s.includes('google') || s.includes('gmail')) return <div className={className}><GoogleLogo /></div>;
  if (s.includes('facebook')) return <div className={`${className} text-[#1877F2]`}><Globe className="w-full h-full"/></div>; 
  if (s.includes('instagram')) return <div className={`${className} text-[#E1306C]`}><Globe className="w-full h-full"/></div>;
  if (s.includes('x') && s.length < 3 || s.includes('twitter')) return <div className={className}><XLogo /></div>;
  if (s.includes('tiktok')) return <div className={className}><TikTokLogo /></div>;
  if (s.includes('meta')) return <div className={className}><MetaLogo /></div>;
  if (s.includes('netflix')) return <div className={className}><NetflixLogo /></div>;
  if (s.includes('aws') || s.includes('amazon')) return <div className={`${className} bg-orange-500 rounded flex items-center justify-center text-white font-bold text-[10px]`}>AWS</div>;
  
  return <div className={`${className} flex items-center justify-center bg-slate-200 text-slate-500 font-bold text-lg rounded-md`}>{s.charAt(0).toUpperCase()}</div>;
};

// ==========================================
// 1. DATA API
// ==========================================
const api = {
  fetchData: async () => {
    await new Promise(resolve => setTimeout(resolve, 800)); 
    return {
      user: { name: 'Agustin', role: 'Admin', company: 'Suma Creativa' },
      vaults: [
        { id: 'personal', name: 'Bóveda Privada', type: 'personal' },
        { id: 'dev', name: 'Desarrollo', type: 'shared', members: 5 },
        { id: 'marketing', name: 'Marketing & Ads', type: 'shared', members: 3 },
        { id: 'finance', name: 'Finanzas', type: 'shared', members: 2, restricted: true, password: '123' } 
      ],
      passwords: [
        { id: 1, vaultId: 'personal', service: 'Google', email: 'agustin@gmail.com', password: 'pass', category: 'Personal', website: 'google.com', notes: 'Cuenta maestra.' },
        { id: 2, vaultId: 'marketing', service: 'Meta Ads', email: 'ads@agencia.com', password: 'marketing_pro', category: 'Marketing', website: 'business.facebook.com', notes: 'Cuenta principal.' },
        { id: 3, vaultId: 'marketing', service: 'Instagram', email: 'social@agencia.com', password: 'insta_secret', category: 'Social', website: 'instagram.com', notes: 'Cliente: Restaurante X' },
        { id: 4, vaultId: 'dev', service: 'AWS Root', email: 'admin@aws.amazon.com', password: 'super_secure_hash', category: 'Infra', website: 'aws.amazon.com', notes: 'ACCESO CRÍTICO.' },
        { id: 5, vaultId: 'dev', service: 'TikTok Ads', email: 'dev@recell.app', password: 'cloud_droplet', category: 'Infra', website: 'tiktok.com', notes: 'Campaña Q3.' },
        { id: 6, vaultId: 'finance', service: 'Stripe', email: 'billing@recell.app', password: 'money_in_bank', category: 'Finance', website: 'stripe.com', notes: 'Solo lectura.' },
      ]
    };
  },
  createPassword: async (newEntry) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return { ...newEntry, id: Date.now() };
  },
  deletePassword: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  },
  createVault: async (newVault) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return { ...newVault, id: newVault.name.toLowerCase().replace(/\s/g, '-'), members: newVault.type === 'shared' ? 1 : 0 };
  }
};

// ==========================================
// 2. LANDING PAGE
// ==========================================
const LandingPage = ({ onLaunchDemo }) => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if(email) { setJoined(true); setTimeout(() => setJoined(false), 3000); setEmail(''); }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white font-sans overflow-x-hidden selection:bg-blue-500 selection:text-white pb-20 relative">
      
      {/* Background Gradients Fixed */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] bg-blue-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-[40vw] h-[40vh] bg-purple-600/5 blur-[100px] rounded-full"></div>
          <div className="absolute top-[40%] left-0 w-[30vw] h-[30vh] bg-emerald-600/5 blur-[100px] rounded-full"></div>
      </div>

      {/* Glass Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-blue-500/10 p-1.5 rounded-lg border border-blue-500/20 backdrop-blur-sm"><ShieldCheck size={22} className="text-blue-400"/></div>
            <span className="font-bold text-xl tracking-tight">VaultSec</span>
            </div>
            <div className="flex gap-8 items-center">
                <a href="#features" className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block font-medium">Soluciones</a>
                <a href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors hidden md:block font-medium">Precios</a>
                <button onClick={onLaunchDemo} className="text-xs font-bold text-white bg-white/10 border border-white/10 px-5 py-2 rounded-full hover:bg-white/20 transition-all backdrop-blur-md">
                Área Clientes
                </button>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 pt-40 pb-32 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur-md text-blue-400 text-[11px] font-bold uppercase tracking-wider mb-8 shadow-lg shadow-blue-900/20">
          <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span></span>
          Sistema Operativo de Seguridad
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-[1.1] text-white">
          El fin de las contraseñas <br/> compartidas en <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Excel.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Diseñado para Agencias y Holdings. Centraliza credenciales, aisla a tus clientes y audita a tu equipo con nuestra tecnología de Bóvedas de Cristal.
        </p>

        {/* --- BOTÓN GLASS PREMIUM --- */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-24">
          <button 
            onClick={onLaunchDemo}
            className="group relative px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-white/40 backdrop-blur-xl rounded-full text-white font-bold text-sm transition-all duration-300 shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_-5px_rgba(59,130,246,0.3)] flex items-center justify-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
            <span className="relative z-10 flex items-center gap-2">
              <Play size={16} fill="currentColor" /> Ver Demo Interactiva
            </span>
          </button>
          <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white flex items-center gap-1 transition-colors px-2 py-2">
            Ver funcionalidades <ChevronRight size={14}/>
          </a>
        </div>

        {/* --- SECTION: EL CAOS ACTUAL (PROBLEM) --- */}
        <div className="mb-32">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-12">¿Te suena familiar?</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-red-500/30 backdrop-blur-md transition-all hover:-translate-y-1 duration-300">
                    <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 text-red-500 border border-red-500/20 group-hover:shadow-[0_0_30px_-5px_rgba(239,68,68,0.3)] transition-shadow">
                        <FileSpreadsheet size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">La Hoja de Cálculo</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        Un archivo "claves_final_v2.xlsx" compartido por email. Si se filtra, pierdes acceso a todos tus clientes en un segundo.
                    </p>
                </div>
                <div className="group p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-orange-500/30 backdrop-blur-md transition-all hover:-translate-y-1 duration-300">
                    <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 text-orange-500 border border-orange-500/20 group-hover:shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)] transition-shadow">
                        <MessageCircle size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">WhatsApp & Slack</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        "Pásame la clave de Instagram". Queda en el historial para siempre. Imposible de auditar, imposible de borrar.
                    </p>
                </div>
                <div className="group p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-yellow-500/30 backdrop-blur-md transition-all hover:-translate-y-1 duration-300">
                    <div className="w-14 h-14 bg-yellow-500/10 rounded-2xl flex items-center justify-center mb-6 text-yellow-500 border border-yellow-500/20 group-hover:shadow-[0_0_30px_-5px_rgba(234,179,8,0.3)] transition-shadow">
                        <AlertOctagon size={28}/>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">El Empleado que se va</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                        Se va un Community Manager. ¿Cambiaste las 40 contraseñas que sabía? ¿O sigues cruzando los dedos?
                    </p>
                </div>
            </div>
        </div>

        {/* --- SECTION: DETALLE DE SERVICIOS (SOLUTION) --- */}
        <div id="features" className="mb-32 text-left">
            <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
                <div className="flex-1">
                    <div className="inline-block p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6"><Layout size={32}/></div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Bóvedas Aisladas: <br/><span className="text-slate-500">Orden en el caos.</span></h2>
                    <p className="text-slate-400 text-lg leading-relaxed mb-8">
                        Olvídate de tener todo mezclado. VaultSec te permite crear espacios estancos para cada cliente.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <div className="mt-1 bg-green-500/10 p-1 rounded text-green-500"><Check size={14}/></div>
                            <div>
                                <strong className="text-white block">Aislamiento Total</strong>
                                <span className="text-slate-500 text-sm">El equipo de "Diseño" jamás verá las claves bancarias de "Finanzas".</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="mt-1 bg-green-500/10 p-1 rounded text-green-500"><Check size={14}/></div>
                            <div>
                                <strong className="text-white block">Offboarding en 1 Clic</strong>
                                <span className="text-slate-500 text-sm">Elimina a un usuario y perderá acceso a todas las bóvedas instantáneamente.</span>
                            </div>
                        </li>
                    </ul>
                </div>
                {/* Visualizer Glass */}
                <div className="flex-1 w-full aspect-video bg-slate-900/60 border border-white/10 rounded-3xl backdrop-blur-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent opacity-50"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 space-y-3">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors backdrop-blur-md">
                            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center font-bold">MK</div>
                            <div className="flex-1">
                                <div className="h-2 w-24 bg-white/20 rounded mb-2"></div>
                                <div className="h-2 w-16 bg-white/10 rounded"></div>
                            </div>
                            <Lock size={16} className="text-white/30"/>
                        </div>
                        <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4 hover:bg-white/10 transition-colors backdrop-blur-md translate-x-4 opacity-70">
                            <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center font-bold">DV</div>
                            <div className="flex-1">
                                <div className="h-2 w-24 bg-white/20 rounded mb-2"></div>
                                <div className="h-2 w-16 bg-white/10 rounded"></div>
                            </div>
                            <Lock size={16} className="text-white/30"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
                <div className="flex-1">
                    <div className="inline-block p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 mb-6"><Activity size={32}/></div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Torre de Control: <br/><span className="text-slate-500">Duerme tranquilo.</span></h2>
                    <p className="text-slate-400 text-lg leading-relaxed mb-8">
                        No puedes proteger lo que no ves. Nuestro motor de inteligencia escanea filtraciones públicas para avisarte antes de que sea tarde.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <div className="mt-1 bg-green-500/10 p-1 rounded text-green-500"><Check size={14}/></div>
                            <div>
                                <strong className="text-white block">Escaneo Dark Web 24/7</strong>
                                <span className="text-slate-500 text-sm">Monitoreamos bases de datos de hackers buscando tus dominios.</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="mt-1 bg-green-500/10 p-1 rounded text-green-500"><Check size={14}/></div>
                            <div>
                                <strong className="text-white block">Salud de Contraseñas</strong>
                                <span className="text-slate-500 text-sm">Detecta qué empleados usan "123456" o repiten la misma clave en todos lados.</span>
                            </div>
                        </li>
                    </ul>
                </div>
                {/* Visualizer Glass */}
                <div className="flex-1 w-full aspect-video bg-slate-900/60 border border-white/10 rounded-3xl backdrop-blur-2xl relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-bl from-red-600/10 to-transparent opacity-50"></div>
                    <div className="relative z-10 text-center">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 mb-4 shadow-[0_0_50px_-10px_rgba(239,68,68,0.3)] animate-pulse">
                            <ShieldAlert size={48}/>
                        </div>
                        <div className="text-white font-bold text-xl">Sistema Activo</div>
                        <div className="text-red-400 text-xs mt-2 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">1 Vulnerabilidad Detectada</div>
                    </div>
                </div>
            </div>
        </div>

        {/* SECURITY SPECS BAR */}
        <div className="py-10 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm mb-32">
            <div className="flex flex-col md:flex-row justify-around items-center gap-8 text-center md:text-left">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-800 rounded-xl text-blue-400"><Lock size={24}/></div>
                    <div><h4 className="text-white font-bold">Cifrado AES-256</h4><p className="text-slate-500 text-xs">Estándar militar bancario</p></div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-800 rounded-xl text-purple-400"><EyeOff size={24}/></div>
                    <div><h4 className="text-white font-bold">Zero-Knowledge</h4><p className="text-slate-500 text-xs">Ni nosotros vemos tus claves</p></div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-800 rounded-xl text-emerald-400"><Server size={24}/></div>
                    <div><h4 className="text-white font-bold">Auto-Backups</h4><p className="text-slate-500 text-xs">Redundancia geográfica global</p></div>
                </div>
            </div>
        </div>

        {/* PRICING */}
        <div id="pricing" className="mb-20">
            <h2 className="text-3xl font-bold text-white mb-12">Seguridad Enterprise, Precio Startup.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <div className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 flex flex-col text-left hover:border-white/10 transition-colors backdrop-blur-xl">
                    <h3 className="text-slate-400 font-bold uppercase tracking-wider text-xs mb-2">Freelance</h3>
                    <div className="text-3xl font-bold text-white mb-4">$0 <span className="text-sm font-normal text-slate-500">/ mes</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="text-blue-500"/> 1 Usuario</li>
                        <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="text-blue-500"/> 50 Contraseñas</li>
                    </ul>
                    <button onClick={onLaunchDemo} className="w-full py-3 border border-slate-700 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-colors">Probar Gratis</button>
                </div>
                <div className="p-8 rounded-3xl bg-slate-900/60 border border-blue-500/50 relative flex flex-col text-left shadow-[0_0_50px_-20px_rgba(59,130,246,0.3)] transform md:-translate-y-4 z-10 backdrop-blur-xl">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">Recomendado</div>
                    <h3 className="text-blue-400 font-bold uppercase tracking-wider text-xs mb-2">Agencia Growth</h3>
                    <div className="text-3xl font-bold text-white mb-4">$29 <span className="text-sm font-normal text-slate-500">/ mes</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center gap-2 text-sm text-white font-medium"><CheckCircle2 size={16} className="text-blue-500"/> Hasta 10 Usuarios</li>
                        <li className="flex items-center gap-2 text-sm text-white font-medium"><CheckCircle2 size={16} className="text-blue-500"/> Bóvedas Ilimitadas</li>
                        <li className="flex items-center gap-2 text-sm text-white font-medium"><CheckCircle2 size={16} className="text-blue-500"/> Dominio Personalizado</li>
                        <li className="flex items-center gap-2 text-sm text-white font-medium"><CheckCircle2 size={16} className="text-blue-500"/> Análisis de Riesgo</li>
                    </ul>
                    <button onClick={onLaunchDemo} className="w-full py-3 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-500 transition-colors shadow-lg">Comenzar Prueba</button>
                </div>
                <div className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 flex flex-col text-left hover:border-white/10 transition-colors backdrop-blur-xl">
                    <h3 className="text-slate-400 font-bold uppercase tracking-wider text-xs mb-2">Holding / Corp</h3>
                    <div className="text-3xl font-bold text-white mb-4">A Medida</div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="text-blue-500"/> Usuarios Ilimitados</li>
                        <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="text-blue-500"/> SSO / SAML</li>
                        <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle2 size={16} className="text-blue-500"/> Opción Self-hosted</li>
                    </ul>
                    <button className="w-full py-3 border border-slate-700 text-white font-bold text-sm rounded-xl hover:bg-slate-800 transition-colors">Contactar Ventas</button>
                </div>
            </div>
        </div>

      </main>

      <footer className="text-center py-12 text-slate-600 text-xs relative z-10 border-t border-white/5 bg-slate-950/50 backdrop-blur-md">
        <div className="flex justify-center gap-6 mb-4 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
        </div>
        <p>© 2025 VaultSec Inc. Seguridad construida para el futuro.</p>
      </footer>
    </div>
  );
};

// ==========================================
// 3. PIN LOGIN (Robusto)
// ==========================================
const PinLogin = ({ onLogin }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState(false);
  const inputRefs = useRef([]);
  const correctPin = '1234'; 

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setError(false);
    // Safe focus with optional chaining
    if (value !== '' && index < 3) inputRefs.current[index + 1]?.focus();
    if (index === 3 && value !== '') {
      if (newPin.join('') === correctPin) onLogin();
      else {
        setError(true);
        setPin(['', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    }
  };
  
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white font-sans">
      <div className="fixed inset-0 bg-slate-950 -z-10"></div>
      <div className="bg-slate-900/80 backdrop-blur-xl p-10 rounded-2xl shadow-2xl w-full max-w-sm text-center border border-white/10 relative">
        <div className="absolute top-4 right-4 bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-1 rounded border border-blue-500/30">DEMO</div>
        <div className="w-16 h-16 bg-blue-600 mx-auto mb-6 flex items-center justify-center shadow-lg shadow-blue-500/30 rounded-xl"><ShieldCheck size={32} className="text-white" /></div>
        <h2 className="text-2xl font-bold mb-2 tracking-tight">VaultSec Enterprise</h2>
        <p className="text-slate-400 mb-8 text-sm">Verificación Requerida</p>
        <div className="flex justify-center gap-3 mb-6">
          {pin.map((digit, index) => (
            <input key={index} ref={(el) => (inputRefs.current[index] = el)} type="password" maxLength={1} value={digit} autoFocus={index === 0} onChange={(e) => handleChange(index, e.target.value)} onKeyDown={(e) => handleKeyDown(index, e)} className={`w-14 h-16 text-center text-3xl bg-slate-800/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-slate-800 transition-all ${error ? 'border-red-500 animate-pulse text-red-500' : ''}`} />
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4"><span className="font-bold text-slate-400">PIN Demo:</span> 1234</p>
      </div>
    </div>
  );
};

// ==========================================
// 4. MAIN DASHBOARD COMPONENTS
// ==========================================
const ShareModal = ({ isOpen, onClose, item }) => {
  const [step, setStep] = useState('config'); const [link, setLink] = useState('');
  if (!isOpen || !item) return null;
  const generateLink = () => { setLink(`https://vault.secure/share/${Math.random().toString(36).substring(7)}`); setStep('result'); };
  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans">
      <div className="bg-white w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 rounded-2xl border border-slate-200/50">
        <div className="px-6 py-4 border-b border-slate-100 bg-white flex justify-between items-center"><h2 className="font-bold text-slate-800 flex items-center gap-2 text-lg"><Share2 size={20} className="text-blue-600"/> Magic Share</h2><button onClick={onClose}><X size={18} className="text-slate-500"/></button></div>
        <div className="p-8">{step === 'config' ? (<div className="space-y-6"><div className="bg-blue-50 p-4 rounded-xl flex gap-4 items-start text-sm text-blue-900 border border-blue-100"><ShieldCheck size={20} className="text-blue-600 shrink-0"/><p>Compartiendo <strong>{item.service}</strong> vía enlace seguro.</p></div><button onClick={generateLink} className="w-full btn-primary">Generar Link</button></div>) : (<div className="space-y-6 text-center"><h3 className="font-bold text-xl text-slate-800">¡Listo!</h3><div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-200"><input readOnly value={link} className="w-full bg-transparent text-center font-mono text-sm outline-none text-slate-600" /><button onClick={() => {navigator.clipboard.writeText(link); onClose(); setStep('config')}} className="btn-primary px-4 aspect-square rounded-xl"><Copy size={18}/></button></div></div>)}</div>
      </div>
    </div>
  );
};

const CreateVaultModal = ({ isOpen, onClose, onCreate }) => {
    if (!isOpen) return null;
    const handleSubmit = (e) => { e.preventDefault(); const formData = new FormData(e.target); onCreate({ name: formData.get('name'), type: formData.get('type'), password: formData.get('password') || null }); onClose(); }
    return (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans">
            <div className="bg-white w-full max-w-sm shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 rounded-2xl"><div className="px-6 py-4 border-b border-slate-100 bg-white flex justify-between items-center"><h2 className="font-bold text-lg text-slate-800">Nueva Bóveda</h2><button onClick={onClose}><X size={18} className="text-slate-500" /></button></div><form onSubmit={handleSubmit} className="p-8 space-y-5"><div><label className="label-text">Nombre</label><input name="name" required autoFocus placeholder="ej. Ventas" className="input-field" /></div><div><label className="label-text">Tipo</label><div className="grid grid-cols-2 gap-3"><label className="cursor-pointer"><input type="radio" name="type" value="shared" defaultChecked className="peer sr-only"/><div className="p-4 border border-slate-200 rounded-xl text-center peer-checked:border-blue-500 peer-checked:bg-blue-50/50 peer-checked:text-blue-700 hover:bg-slate-50 transition-all"><Users className="mx-auto mb-2" size={24}/><span className="text-sm font-bold">Equipo</span></div></label><label className="cursor-pointer"><input type="radio" name="type" value="personal" className="peer sr-only"/><div className="p-4 border border-slate-200 rounded-xl text-center peer-checked:border-blue-500 peer-checked:bg-blue-50/50 peer-checked:text-blue-700 hover:bg-slate-50 transition-all"><User className="mx-auto mb-2" size={24}/><span className="text-sm font-bold">Privada</span></div></label></div></div><button className="w-full btn-primary mt-4">Crear</button></form></div>
        </div>
    );
};

const AddPasswordModal = ({ isOpen, onClose, onSave, vaults, currentVaultId }) => {
  const [isSaving, setIsSaving] = useState(false);
  if (!isOpen) return null;
  const handleSubmit = async (e) => { e.preventDefault(); setIsSaving(true); const formData = new FormData(e.target); await onSave({ service: formData.get('service'), email: formData.get('email'), password: formData.get('password'), website: formData.get('website'), vaultId: formData.get('vaultId'), notes: formData.get('notes'), }); setIsSaving(false); onClose(); };
  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans">
      <div className="bg-white w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200 rounded-2xl border border-slate-200/50">
        <div className="px-8 py-6 border-b flex justify-between items-center bg-white"><h2 className="text-2xl font-bold text-slate-900">Agregar Credencial</h2><button onClick={onClose} className="p-2 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"><X size={20} className="text-slate-500" /></button></div>
        <form onSubmit={handleSubmit} className="p-8 grid grid-cols-2 gap-6">
          <div className="col-span-2"><label className="label-text">Guardar en Bóveda</label><select name="vaultId" defaultValue={currentVaultId} className="input-field bg-blue-50/50 border-blue-200 text-blue-900 font-bold">{vaults && vaults.map(v => (<option key={v.id} value={v.id}>{v.name}</option>))}</select></div>
          <div className="col-span-2"><label className="label-text">Servicio</label><input name="service" required autoFocus placeholder="ej. AWS" className="input-field" /></div>
          <div className="col-span-2"><label className="label-text">Sitio Web</label><input name="website" placeholder="aws.amazon.com" className="input-field" /></div>
          <div className="col-span-2"><label className="label-text">Email</label><input name="email" required placeholder="admin@co.com" className="input-field" /></div>
          <div className="col-span-2"><label className="label-text">Contraseña</label><input name="password" type="password" required className="input-field" /></div>
          <div className="col-span-2"><label className="label-text">Notas</label><textarea name="notes" className="input-field h-24 resize-none" /></div>
          <div className="col-span-2 pt-4"><button type="submit" disabled={isSaving} className="w-full btn-primary">{isSaving ? 'Guardando...' : 'Guardar'}</button></div>
        </form>
      </div>
    </div>
  );
};

const VaultCard = ({ vault, isActive, onClick, isLocked }) => (
    <button onClick={onClick} className={`w-full text-left px-3 py-2.5 mb-1 transition-all duration-200 group flex items-center gap-3 rounded-xl font-sans border border-transparent ${isActive ? 'bg-blue-500/20 text-blue-400 border-blue-500/20' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}`}>
        <Shield size={20} className={isActive ? 'text-blue-400 fill-blue-500/10' : 'text-slate-500 group-hover:text-slate-300'} />
        <div className="flex-1 min-w-0"><div className="flex items-center gap-2"><p className={`text-[13px] font-semibold truncate ${isActive ? 'text-blue-400' : ''}`}>{vault.name}</p>{vault.password && (<Lock size={10} className={`text-slate-500 ${isLocked ? 'opacity-100' : 'opacity-30'}`} />)}</div></div>
    </button>
);

const SecurityDashboard = ({ data }) => {
  const weak = data?.passwords ? data.passwords.filter(p => p.password.length < 8).length : 0;
  const score = Math.max(0, Math.round(100 - ((weak + 3) * 15)));
  return (
    <div className="flex-1 bg-slate-50/50 p-8 lg:p-12 overflow-y-auto w-full h-full font-sans font-medium backdrop-blur-sm">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10"><h1 className="text-4xl font-bold text-slate-900 mb-3 flex items-center gap-4"><Activity className="text-red-500" size={36}/> Dashboard</h1><p className="text-slate-500 text-lg">Estado de seguridad para <span className="font-semibold text-slate-700">{data?.user?.company}</span>.</p></div>
        <div className="bg-white p-8 shadow-sm border border-slate-200/60 mb-10 flex items-center justify-between relative overflow-hidden rounded-3xl">
          <div className="relative z-10"><h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Salud de Bóveda</h2><div className="text-7xl font-extrabold text-slate-900 mb-3">{score}%</div><p className="text-base text-slate-500 font-medium">Estado: <span className={score > 80 ? "text-green-600 font-bold" : "text-orange-500 font-bold"}>{score > 80 ? 'Protegido' : 'En Riesgo'}</span>.</p></div>
          <div className="hidden md:flex relative items-center justify-center"><div className="w-40 h-40 bg-slate-50 border border-slate-100 rounded-[32px] shadow-inner flex items-center justify-center relative overflow-hidden"><div className="absolute inset-4 border-[6px] border-slate-100 rounded-full"></div><div className="absolute inset-4 border-[6px] border-blue-500 border-r-transparent border-b-transparent rounded-full animate-spin-slow"></div><div className="relative z-10 bg-white p-4 rounded-2xl shadow-sm border border-slate-100"><ShieldCheck size={40} className="text-blue-600" /></div></div></div>
        </div>
        {/* DIAGNOSIS & SOLUTIONS RESTORED */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
                <h3 className="font-bold text-slate-800 text-xl flex items-center gap-3"><AlertTriangle size={24} className="text-orange-500"/> Análisis de Riesgo</h3>
                <div className="bg-white border border-l-4 border-l-red-500 border-slate-200/60 p-6 shadow-sm rounded-3xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4"><div className="flex items-center gap-4"><div className="bg-red-50 p-3 rounded-2xl text-red-500 border border-red-100"><ShieldAlert size={24}/></div><div><h4 className="font-bold text-slate-900 text-lg">Credencial Vulnerada</h4><p className="text-sm text-red-500 font-medium">Leak en Dark Web 2024</p></div></div><span className="bg-red-100 text-red-700 text-xs font-extrabold px-3 py-1.5 rounded-full">URGENTE</span></div>
                    <p className="text-sm text-slate-600 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100 leading-relaxed"><strong>Causa:</strong> La contraseña de <em>Adobe Creative Cloud</em> coincide con patrones filtrados.</p>
                    <button className="w-full py-3 bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-colors rounded-2xl flex items-center justify-center gap-2">Rotar Contraseña <ArrowRight size={16}/></button>
                </div>
                <div className="bg-white border border-l-4 border-l-orange-500 border-slate-200/60 p-6 shadow-sm rounded-3xl relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4"><div className="flex items-center gap-4"><div className="bg-orange-50 p-3 rounded-2xl text-orange-500 border border-orange-100"><RefreshCw size={24}/></div><div><h4 className="font-bold text-slate-900 text-lg">Reutilización</h4><p className="text-sm text-orange-500 font-medium">2 cuentas comparten claves</p></div></div></div>
                    <button className="w-full py-3 border-2 border-slate-200 text-slate-700 font-bold text-sm hover:border-slate-300 hover:bg-slate-50 transition-colors rounded-2xl">Ver Cuentas</button>
                </div>
            </div>
            <div className="space-y-6">
                <h3 className="font-bold text-slate-800 text-xl flex items-center gap-3"><Check size={24} className="text-green-600"/> Soluciones Rápidas</h3>
                 <div className="bg-white border border-slate-200/60 p-6 shadow-sm rounded-3xl flex items-center justify-between"><div><h4 className="font-bold text-slate-900 text-lg mb-1">Contraseñas Débiles</h4><p className="text-sm text-slate-500 font-medium">{weak} cuentas vulnerables</p></div><button className="px-5 py-2.5 bg-slate-900 text-white text-sm font-bold hover:bg-black rounded-xl transition-colors">Auto-Fix</button></div>
                 <div className="bg-slate-900 p-8 text-white rounded-3xl relative overflow-hidden shadow-lg border border-white/10"><div className="relative z-10"><h4 className="font-bold text-xl mb-3">Activar 2FA Forzoso</h4><p className="text-slate-300 text-sm mb-6 leading-relaxed max-w-xs">Obligar a todo el equipo a usar autenticación.</p><button className="px-5 py-2.5 bg-blue-600 text-white text-sm font-bold hover:bg-blue-500 rounded-xl transition-colors shadow-md shadow-blue-500/20">Activar</button></div><ShieldCheck size={140} className="absolute -bottom-8 -right-8 text-white/10"/></div>
            </div>
        </div>
      </div>
    </div>
  );
};

const DetailView = ({ item, onDelete, currentVault, onShare }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!item) return (<div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 h-full font-sans backdrop-blur-sm"><div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-200"><Lock size={40} className="text-slate-300" /></div><p className="text-xl font-bold text-slate-600">Selecciona un ítem</p></div>);
  const CopyButton = ({ text }) => { const [copied, setCopied] = useState(false); return (<button onClick={() => {navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000)}} className="p-2.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all rounded-xl border border-transparent hover:border-blue-100">{copied ? <Check size={20} className="text-green-600" /> : <Copy size={20} />}</button>); };
  
  return (
    <div className="flex-1 bg-white/80 backdrop-blur-xl h-full overflow-y-auto p-8 lg:p-12 font-sans border-l border-slate-200/50" key={item.id}>
      <div className="flex justify-between items-start mb-10"><div className="flex gap-6 items-center"><div className="w-20 h-20 bg-white border-2 border-slate-100 flex items-center justify-center text-4xl font-bold shadow-sm text-slate-700 rounded-[24px]"><ServiceIcon service={item.service} className="w-10 h-10"/></div><div><div className="flex items-center gap-3 mb-2"><h1 className="text-3xl font-bold text-slate-900">{item.service}</h1>{currentVault?.type === 'shared' && <span className="bg-slate-900 text-white text-[10px] font-bold px-3 py-1 uppercase rounded-md tracking-wider">EQUIPO</span>}</div><a href={`https://${item.website}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1.5 text-base font-medium"><Globe size={16} /> {item.website || 'No website'}</a></div></div><div className="flex gap-2"><button onClick={() => onShare(item)} className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 rounded-xl transition-colors border border-slate-200"><Share2 size={18} /> Compartir</button><button onClick={() => {if(confirm(`¿Eliminar ${item.service}?`)) {setIsDeleting(true); onDelete(item.id)}}} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors border border-transparent hover:border-red-100">{isDeleting ? <Loader2 size={22} className="animate-spin"/> : <Trash2 size={22} />}</button></div></div>
      <div className="space-y-8 max-w-4xl"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><div className="group"><label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2 ml-1"><User size={14} /> Usuario / Email</label><div className="flex items-center justify-between p-4 bg-slate-50 border-2 border-slate-100 hover:border-slate-300 transition-all rounded-2xl group-hover:bg-slate-100"><span className="text-slate-800 font-medium text-lg select-all truncate">{item.email}</span><CopyButton text={item.email} /></div></div><div className="group"><label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2 ml-1"><Key size={14} /> Contraseña</label><div className="flex items-center justify-between p-4 bg-slate-50 border-2 border-slate-100 hover:border-slate-300 transition-all rounded-2xl group-hover:bg-slate-100"><span className={`text-slate-800 font-mono font-medium text-lg ${!showPassword ? 'tracking-widest' : ''}`}>{showPassword ? item.password : '••••••••••••••••'}</span><div className="flex gap-1"><button onClick={() => setShowPassword(!showPassword)} className="p-2.5 text-slate-400 hover:text-slate-600 rounded-xl transition-colors border border-transparent hover:border-slate-200">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button><CopyButton text={item.password} /></div></div></div></div></div>
    </div>
  );
};

const VaultAccessModal = ({ isOpen, onClose, onUnlock, vaultName }) => {
    const [pass, setPass] = useState(''); const [error, setError] = useState(false);
    if (!isOpen) return null;
    const handleSubmit = (e) => { e.preventDefault(); onUnlock(pass, (isValid) => { if(isValid) { setPass(''); setError(false); onClose(); } else { setError(true); } }); };
    return (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 font-sans">
            <div className="bg-slate-900/90 w-full max-w-sm shadow-2xl border border-white/10 animate-in fade-in zoom-in duration-200 rounded-2xl"><div className="p-8 text-center"><div className="w-20 h-20 bg-red-500/20 flex items-center justify-center mx-auto mb-6 text-red-500 rounded-2xl border border-red-500/20"><LockKeyhole size={40} /></div><h2 className="text-2xl font-bold text-white mb-2">Bóveda Bloqueada</h2><p className="text-slate-400 text-sm mb-8">Ingresa contraseña para: <strong>{vaultName}</strong></p><form onSubmit={handleSubmit} className="space-y-4"><input type="password" autoFocus value={pass} onChange={(e) => setPass(e.target.value)} className={`w-full p-4 bg-slate-800/50 border text-white text-center text-xl tracking-widest outline-none rounded-2xl focus:border-blue-500 focus:bg-slate-800 transition-all ${error ? 'border-red-500 text-red-500' : 'border-slate-700'}`} placeholder="••••••"/>{error && <p className="text-red-400 text-sm font-medium">Contraseña incorrecta</p>}<div className="flex gap-3 mt-6"><button type="button" onClick={onClose} className="flex-1 py-3 text-slate-300 hover:bg-slate-800 font-medium transition-colors rounded-xl border border-slate-700">Cancelar</button><button type="submit" className="flex-1 py-3 bg-white hover:bg-slate-200 text-black font-bold transition-colors rounded-xl">Abrir</button></div></form></div></div>
        </div>
    );
}

// ==========================================
// 6. MAIN DASHBOARD (SAFE LOADING & UI)
// ==========================================
const Dashboard = ({ onLogout }) => {
  const [data, setData] = useState(null); 
  const [selectedVault, setSelectedVault] = useState('personal');
  const [currentView, setCurrentView] = useState('security');
  const [selectedId, setSelectedId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVaultModalOpen, setIsVaultModalOpen] = useState(false);
  const [shareItem, setShareItem] = useState(null);
  const [accessModal, setAccessModal] = useState({ isOpen: false, vault: null });
  const [unlockedVaults, setUnlockedVaults] = useState(['personal']);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const init = async () => {
        try {
            const response = await api.fetchData();
            setData(response);
            if(response?.vaults?.length > 0) setSelectedVault(response.vaults[0].id);
        } catch (e) {
            console.error("Error loading data", e);
        } finally {
            setIsLoading(false);
        }
    };
    init();
  }, []);

  const handleCreate = async (newEntry) => { const saved = await api.createPassword(newEntry); setData(prev => ({ ...prev, passwords: [saved, ...prev.passwords] })); setSelectedId(saved.id); setSelectedVault(saved.vaultId); setCurrentView('vaults'); };
  const handleDelete = async (id) => { await api.deletePassword(id); setData(prev => ({ ...prev, passwords: prev.passwords.filter(p => p.id !== id) })); setSelectedId(null); };
  const handleCreateVault = async (newVaultData) => { const savedVault = await api.createVault(newVaultData); setData(prev => ({ ...prev, vaults: [...prev.vaults, savedVault] })); if(!savedVault.password) setUnlockedVaults(prev => [...prev, savedVault.id]); setSelectedVault(savedVault.id); };
  const handleVaultSelect = (vault) => { if (vault.password && !unlockedVaults.includes(vault.id)) { setAccessModal({ isOpen: true, vault: vault }); return; } setSelectedVault(vault.id); setCurrentView('vaults'); setSelectedId(null); };
  const handleUnlock = (passwordInput, callback) => { const targetVault = accessModal.vault; if (passwordInput === targetVault.password) { setUnlockedVaults(prev => [...prev, targetVault.id]); setSelectedVault(targetVault.id); setCurrentView('vaults'); setSelectedId(null); callback(true); } else { callback(false); } };

  // FIX PANTALLA BLANCA: Loader oscuro
  if (isLoading || !data) {
      return (
        <div className="flex h-screen bg-slate-950 items-center justify-center font-sans">
            <div className="text-center">
                <Loader2 className="animate-spin text-blue-600 mx-auto mb-4" size={40} />
                <p className="text-slate-500 text-sm">Cargando Bóveda...</p>
            </div>
        </div>
      );
  }

  const filteredPasswords = data.passwords ? data.passwords.filter(p => p.vaultId === selectedVault && p.service.toLowerCase().includes(searchTerm.toLowerCase())) : [];
  const selectedItem = data.passwords ? data.passwords.find(p => p.id === selectedId) : null;
  // Fallback seguro si no hay vaults
  const currentVaultInfo = data.vaults ? (data.vaults.find(v => v.id === selectedVault) || data.vaults[0]) : { name: 'Cargando...', type: 'personal' };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden bg-[url('https://assets.codepen.io/t-1/macos-monterey-dark.jpg')] bg-cover bg-center">
      {/* Fallback Background */}
      <div className="fixed inset-0 bg-slate-900 -z-10"></div>

      <aside className="w-64 bg-slate-900/90 backdrop-blur-xl text-slate-400 flex flex-col border-r border-white/10 shrink-0 font-sans">
        <div className="p-4 flex-1 overflow-y-auto pt-8">
           <div className="flex items-center gap-3 text-white mb-10 px-2"><div className="bg-blue-600/90 p-2 rounded-xl shadow-lg shadow-blue-500/20 border border-blue-500/30"><ShieldCheck size={20} /></div><div><h2 className="font-bold text-sm leading-tight">VaultSec</h2><p className="text-[11px] text-slate-500 uppercase tracking-widest font-bold">Empresas</p></div></div>
           <div className="mb-8"><p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest pl-3 mb-2">Análisis</p><button onClick={() => { setCurrentView('security'); setSelectedId(null); }} className={`w-full flex items-center gap-3 px-3 py-2.5 transition-all rounded-xl group font-sans border ${currentView === 'security' ? 'bg-red-500/15 text-red-500 border-red-500/20' : 'hover:bg-white/5 text-slate-400 hover:text-slate-200 border-transparent'}`}><div className="relative"><Activity size={20} className={currentView === 'security' ? 'text-red-500' : 'text-slate-500 group-hover:text-red-400'} /><div className="absolute inset-0 bg-red-500 rounded-full blur-md opacity-20 animate-pulse-glow"></div></div><span className="text-[13px] font-semibold">Dashboard</span></button></div>
           <div className="mb-2 flex items-center justify-between pl-3 pr-2"><p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest">Bóvedas</p><button onClick={() => setIsVaultModalOpen(true)} className="text-slate-500 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-xl"><Plus size={14}/></button></div>
           <div className="space-y-0.5">{data.vaults && data.vaults.map(vault => (<VaultCard key={vault.id} vault={vault} isActive={currentView === 'vaults' && selectedVault === vault.id} isLocked={vault.password && !unlockedVaults.includes(vault.id)} onClick={() => handleVaultSelect(vault)}/>))}</div>
        </div>
        <div className="p-4 border-t border-white/10 bg-slate-900/50 backdrop-blur-md"><div className="flex items-center gap-3 mb-1 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-white/10"><div className="w-9 h-9 bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xs font-bold rounded-[10px] shadow-sm border border-white/10">{data.user.name?.charAt(0)}</div><div className="flex-1 min-w-0"><p className="text-sm font-bold text-white truncate group-hover:text-blue-400 transition-colors">{data.user.name}</p><p className="text-[11px] text-slate-500 truncate">{data.user.role}</p></div><button onClick={onLogout} className="text-slate-500 hover:text-red-400 p-1.5 hover:bg-red-500/10 rounded-xl transition-all"><LogOut size={18} /></button></div></div>
      </aside>

      {currentView === 'security' ? (<SecurityDashboard data={data} />) : (
        <>
            <div className="w-80 bg-white/80 backdrop-blur-xl border-r border-slate-200/50 flex flex-col shadow-sm z-10 shrink-0 font-sans">
                <div className="p-6 border-b border-slate-100/50">
                    <h2 className="font-bold text-xl text-slate-900 mb-1">{currentVaultInfo?.name || 'Bóveda'}</h2>
                    <p className="text-xs text-slate-500 font-medium mb-4 flex items-center gap-1.5">{currentVaultInfo?.type === 'shared' ? <Users size={14}/> : <User size={14}/>}{currentVaultInfo?.type === 'shared' ? `${currentVaultInfo.members} Miembros` : 'Bóveda Privada'}</p>
                    <div className="relative"><Search className="absolute left-3.5 top-3 text-slate-400" size={18} /><input type="text" placeholder="Buscar..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-slate-100/80 border-2 border-transparent focus:bg-white focus:ring-0 focus:border-blue-500 rounded-xl text-sm font-medium outline-none transition-all"/></div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {filteredPasswords.length === 0 ? (<div className="p-8 text-center text-slate-400 text-sm"><div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4"><FolderClosed size={24} className="text-slate-300"/></div><p className="font-medium">Sin ítems.</p><button onClick={() => setIsModalOpen(true)} className="text-blue-600 font-bold mt-2 hover:underline">Crear uno</button></div>) : (filteredPasswords.map(item => (
                    <div key={item.id} onClick={() => setSelectedId(item.id)} className={`p-3.5 rounded-xl cursor-pointer transition-all group flex items-center gap-4 border ${selectedId === item.id ? 'bg-blue-500/10 border-blue-500/20' : 'hover:bg-slate-100/80 border-transparent'}`}>
                        <div className={`w-11 h-11 flex items-center justify-center font-bold text-lg shadow-sm transition-colors rounded-xl border ${selectedId === item.id ? 'bg-white border-blue-200' : 'bg-white border-slate-200 text-slate-500 group-hover:border-slate-300'}`}><ServiceIcon service={item.service} className="w-6 h-6"/></div>
                        <div className="flex-1 min-w-0"><h4 className={`font-bold text-[15px] truncate ${selectedId === item.id ? 'text-blue-700' : 'text-slate-700'}`}>{item.service}</h4><p className="text-xs text-slate-400 font-medium truncate">{item.email}</p></div>
                    </div>
                )))}
                </div>
                <div className="p-4 border-t border-slate-100/50 bg-white/50"><button onClick={() => setIsModalOpen(true)} className="w-full py-3 bg-slate-900 text-white hover:bg-blue-600 flex items-center justify-center gap-2 text-sm font-bold transition-all shadow-lg shadow-slate-900/10 hover:shadow-blue-600/20 rounded-xl"><Plus size={18} /> Nuevo Item</button></div>
            </div>
            <div className="flex-1 bg-slate-50/50 relative hidden md:block backdrop-blur-md"><DetailView item={selectedItem} onDelete={handleDelete} currentVault={currentVaultInfo} onShare={(item) => setShareItem(item)}/></div>
        </>
      )}

      {/* Modales */}
      <AddPasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleCreate} vaults={data?.vaults || []} currentVaultId={selectedVault}/>
      <CreateVaultModal isOpen={isVaultModalOpen} onClose={() => setIsVaultModalOpen(false)} onCreate={handleCreateVault}/>
      <ShareModal isOpen={!!shareItem} item={shareItem} onClose={() => setShareItem(null)}/>
      <VaultAccessModal isOpen={accessModal.isOpen} vaultName={accessModal.vault?.name} onClose={() => setAccessModal({isOpen: false, vault: null})} onUnlock={handleUnlock} />
    </div>
  );
};

// ==========================================
// 8. APP CONTAINER
// ==========================================
export default function App() {
  const [view, setView] = useState('landing');
  return (
    <>
      {view === 'landing' && <LandingPage onLaunchDemo={() => setView('login')} />}
      {view === 'login' && <PinLogin onLogin={() => setView('dashboard')} />}
      {view === 'dashboard' && <Dashboard onLogout={() => setView('landing')} />}
      <style>{`
        .input-field { width: 100%; padding: 0.875rem 1rem; background-color: #f8fafc; border: 2px solid #e2e8f0; border-radius: 12px; outline: none; transition: all 0.2s; font-size: 0.9375rem; font-weight: 500; color: #1e293b; }
        .input-field:focus { background-color: white; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1); }
        .label-text { display: block; font-size: 0.75rem; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; margin-left: 0.25rem; }
        .btn-primary { padding: 0.875rem; background-color: #0f172a; color: white; font-weight: 700; border-radius: 12px; transition: all 0.2s; display: flex; justify-content: center; align-items: center; font-size: 0.9375rem; }
        .btn-primary:hover { background-color: #3b82f6; box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3); }
        .btn-primary:active { transform: scale(0.98); }
        .animate-spin-slow { animation: spin 3s linear infinite; }
        @keyframes pulse-glow { 0%, 100% { opacity: 0.2; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.5); } }
        .animate-pulse-glow { animation: pulse-glow 2s infinite; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(156, 163, 175, 0.3); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(156, 163, 175, 0.5); }
      `}</style>
    </>
  );
}