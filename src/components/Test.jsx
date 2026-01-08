"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Target, Rocket, Users, Flame,
    Image as ImageIcon, Layout, ArrowRight,
    Info, Sparkles, ChevronLeft, Loader2,
    Video, Wand2, Download, Zap, MousePointer2,
    CheckCircle2
} from 'lucide-react';

const Tooltip = ({ text }) => (
    <div className="group relative inline-block ml-2">
        <Info size={14} className="text-zinc-500 hover:text-blue-400 transition-colors cursor-help" />
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block w-56 p-4 bg-zinc-900/95 backdrop-blur-2xl text-[12px] text-zinc-300 rounded-[20px] shadow-2xl border border-white/10 z-[100]">
            {text}
        </div>
    </div>
);

const IconButton = ({ icon: Icon, label, onClick, primary, disabled, loading }) => (
    <button
        disabled={disabled || loading}
        onClick={onClick}
        className={`
      flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold tracking-tight transition-all duration-500
      ${primary
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_20px_40px_rgba(37,99,235,0.25)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.4)] disabled:bg-zinc-800'
                : 'bg-zinc-900 border border-white/5 hover:border-white/10 text-zinc-400 hover:text-white'}
      disabled:opacity-40 disabled:cursor-not-allowed active:scale-95
    `}
    >
        {loading ? <Loader2 className="animate-spin" size={20} /> : <Icon size={20} />}
        {label}
    </button>
);

export default function NanoBananaWizard() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        stage: '',
        format: '',
        description: '',
        expertMode: false
    });

    const STEPS = [
        { id: 1, label: 'Strategy', detail: 'Campaign Intent' },
        { id: 2, label: 'Format', detail: 'Visual Asset' },
        { id: 3, label: 'Content', detail: 'AI Engineering' },
        { id: 4, label: 'Review', detail: 'Final Output' }
    ];

    const handleGenerate = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(4);
        }, 2500);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-zinc-200 font-sans selection:bg-blue-500/30 overflow-x-hidden">
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-600/5 blur-[160px] rounded-full" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-purple-600/5 blur-[160px] rounded-full" />
            </div>

            <nav className="fixed top-0 left-0 right-0 z-[60] bg-[#050505]/60 backdrop-blur-xl border-b border-white/5">
                <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-[0_8px_20px_rgba(37,99,235,0.3)]">
                            <Zap className="text-white fill-white" size={22} />
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="text-xl font-black text-white tracking-tighter uppercase italic">Nano Banana <span className="text-blue-500">Pro</span></h1>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">AI Node Active</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-10">
                        {STEPS.map((s) => (
                            <div
                                key={s.id}
                                className="relative flex flex-col items-center cursor-pointer"
                                onClick={() => {
                                    // Only allow navigation to completed steps or the current step
                                    if (s.id <= step || s.id === step + 1) {
                                        setStep(s.id);
                                    }
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-1 rounded-full transition-all duration-1000 ${step >= s.id ? 'bg-blue-500' : 'bg-zinc-800'}`} />
                                    <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${step === s.id ? 'text-blue-400' : 'text-zinc-600'} ${s.id <= step || s.id === step + 1 ? 'hover:text-blue-400' : 'cursor-not-allowed opacity-50'}`}>
                                        {s.label}
                                    </span>
                                </div>
                                {step === s.id && (
                                    <motion.div layoutId="nav-underline" className="absolute -bottom-8 w-1 h-1 rounded-full bg-blue-500 shadow-[0_0_10px_#2563EB]" />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="hidden lg:flex items-center gap-3 bg-zinc-900/50 p-1.5 rounded-2xl border border-white/5">
                        <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center text-[10px] font-bold">JD</div>
                        <span className="text-xs font-semibold px-2">Design Workspace</span>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-8 pt-44 pb-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 30, filter: 'blur(15px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -30, filter: 'blur(15px)' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex flex-col lg:flex-row gap-16">
                            <div className="flex-1 space-y-12">
                                {step === 1 && (
                                    <div className="space-y-10">
                                        <header className="space-y-4">
                                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                                                <Sparkles size={14} className="text-blue-400" />
                                                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Phase 01: Strategic Intent</span>
                                            </div>
                                            <h2 className="text-5xl font-bold tracking-tight text-white leading-[1.1]">Where are you in the <br /><span className="text-zinc-500 italic">Conversion Funnel?</span></h2>
                                        </header>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {[
                                                { id: 'testing', icon: Target, title: 'Testing Stage', desc: 'Diversified visual hooks to identify high-CTR patterns.' },
                                                { id: 'persona', icon: Users, title: 'New Persona', desc: 'Adapt winning visual logic to a fresh demographic.' },
                                                { id: 'scaling', icon: Flame, title: 'Scaling Win', desc: 'Aggressive variations for volume-based scaling.', badge: 'Peak Performance' },
                                                { id: 'competitor', icon: MousePointer2, title: 'Competitor Edge', desc: 'Deconstruct and outperform competitor visual cues.' },
                                            ].map((card) => (
                                                <div
                                                    key={card.id}
                                                    onClick={() => setFormData({ ...formData, stage: card.id })}
                                                    className={`group relative p-8 rounded-[40px] cursor-pointer border-2 transition-all duration-700 overflow-hidden ${formData.stage === card.id
                                                        ? 'bg-blue-600 border-blue-500 shadow-[0_30px_60px_rgba(37,99,235,0.2)]'
                                                        : 'bg-zinc-900/40 border-white/5 hover:border-white/20'
                                                        }`}
                                                >
                                                    {card.badge && (
                                                        <span className="absolute top-8 right-8 text-[9px] font-black text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full uppercase tracking-widest border border-blue-400/20 group-hover:text-white group-hover:bg-white/20 group-hover:border-white/30">
                                                            {card.badge}
                                                        </span>
                                                    )}
                                                    <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center mb-8 transition-all duration-700 ${formData.stage === card.id ? 'bg-white text-blue-600 scale-110 shadow-2xl' : 'bg-zinc-800 text-zinc-400'}`}>
                                                        <card.icon size={32} strokeWidth={1.5} />
                                                    </div>
                                                    <h3 className={`text-2xl font-bold mb-3 ${formData.stage === card.id ? 'text-white' : 'text-white'}`}>{card.title}</h3>
                                                    <p className={`text-sm leading-relaxed ${formData.stage === card.id ? 'text-blue-100' : 'text-zinc-500'}`}>{card.desc}</p>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="pt-12 flex justify-end border-t border-white/5">
                                            <IconButton icon={ArrowRight} label="Initialize Asset Format" primary disabled={!formData.stage} onClick={() => setStep(2)} />
                                        </div>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-10">
                                        <header className="space-y-4">
                                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                                                <ImageIcon size={14} className="text-blue-400" />
                                                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Phase 02: Output Architecture</span>
                                            </div>
                                            <h2 className="text-5xl font-bold tracking-tight text-white">Select Your <br /><span className="text-zinc-500 italic">Visual Medium</span></h2>
                                        </header>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                            {[
                                                { id: 'story', icon: ImageIcon, title: 'Native Story', desc: '9:16 vertical immersion.' },
                                                { id: 'feed', icon: Layout, title: 'Feed Square', desc: '1:1 social standard.' },
                                                { id: 'video', icon: Video, title: 'AI Video UGC', desc: '15s synthetic motion.', badge: 'Labs' },
                                            ].map((card) => (
                                                <div
                                                    key={card.id}
                                                    onClick={() => setFormData({ ...formData, format: card.id })}
                                                    className={`p-8 rounded-[40px] cursor-pointer border-2 transition-all duration-700 ${formData.format === card.id
                                                        ? 'bg-blue-600 border-blue-500 shadow-[0_30px_60px_rgba(37,99,235,0.2)]'
                                                        : 'bg-zinc-900/40 border-white/5 hover:border-white/20'
                                                        }`}
                                                >
                                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${formData.format === card.id ? 'bg-white text-blue-600' : 'bg-zinc-800 text-zinc-500'}`}>
                                                        <card.icon size={26} strokeWidth={1.5} />
                                                    </div>
                                                    <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                                                    <p className={`text-xs ${formData.format === card.id ? 'text-blue-100' : 'text-zinc-500'}`}>{card.desc}</p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-5 p-6 bg-zinc-900/50 rounded-[30px] border border-white/5 group hover:border-blue-500/30 transition-all duration-500">
                                            <div className="relative">
                                                <input
                                                    type="checkbox"
                                                    id="expert-mode"
                                                    className="peer absolute opacity-0 w-full h-full cursor-pointer z-10"
                                                    onChange={(e) => setFormData({ ...formData, expertMode: e.target.checked })}
                                                />
                                                <div className="w-6 h-6 rounded-md bg-zinc-800 border border-white/10 flex items-center justify-center peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all">
                                                    <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-checked:opacity-100" />
                                                </div>
                                            </div>
                                            <label htmlFor="expert-mode" className="flex-1 flex items-center text-sm font-bold text-zinc-400 group-hover:text-white cursor-pointer transition-colors">
                                                Unlock Expert Control Nodes
                                                <Tooltip text="Direct control over lighting temperatures, camera depth-of-field, and prompt weighting." />
                                            </label>
                                        </div>

                                        <div className="pt-12 flex justify-between border-t border-white/5">
                                            <IconButton icon={ChevronLeft} label="Previous Step" onClick={() => setStep(1)} />
                                            <IconButton icon={ArrowRight} label="Define Core Context" primary disabled={!formData.format} onClick={() => setStep(3)} />
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-10">
                                        <header className="space-y-4">
                                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                                                <Wand2 size={14} className="text-blue-400" />
                                                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Phase 03: Engineering Content</span>
                                            </div>
                                            <h2 className="text-5xl font-bold tracking-tight text-white leading-tight">Prompt your <br /><span className="text-zinc-500 italic">Product DNA</span></h2>
                                        </header>
                                        <div className="space-y-8">
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-end px-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Semantic Context</label>
                                                    <span className="text-[10px] text-zinc-600 font-bold">Characters: {formData.description.length} / 500</span>
                                                </div>
                                                <textarea
                                                    className="w-full bg-zinc-900/60 border border-white/5 rounded-[40px] p-10 text-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-[20px] focus:ring-blue-500/5 transition-all min-h-[220px] placeholder:text-zinc-800 font-medium leading-relaxed"
                                                    placeholder="Example: Modern, sustainable skincare set displayed on a marble surface with natural morning sunlight cast through a window..."
                                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                />
                                            </div>

                                            {formData.expertMode && (
                                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                    <div className="p-8 bg-zinc-900/40 rounded-[35px] border border-white/5 space-y-4">
                                                        <label className="text-[10px] uppercase font-black tracking-widest text-zinc-600 block">AI Temperature (Creativity)</label>
                                                        <input type="range" className="w-full accent-blue-600 bg-zinc-800 h-1.5 rounded-full appearance-none cursor-pointer" />
                                                        <div className="flex justify-between text-[9px] font-bold text-zinc-700">
                                                            <span>PRECISE</span>
                                                            <span>ABSTRACT</span>
                                                        </div>
                                                    </div>
                                                    <div className="p-8 bg-zinc-900/40 rounded-[35px] border border-white/5 space-y-4">
                                                        <label className="text-[10px] uppercase font-black tracking-widest text-zinc-600 block">Lighting Profile</label>
                                                        <select className="bg-transparent text-sm font-bold w-full outline-none text-white cursor-pointer">
                                                            <option className="bg-zinc-900">Cinematic Studio (Hard)</option>
                                                            <option className="bg-zinc-900">Golden Hour (Soft)</option>
                                                            <option className="bg-zinc-900">Cyberpunk Neon</option>
                                                        </select>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </div>

                                        <div className="pt-12 flex justify-between border-t border-white/5">
                                            <IconButton icon={ChevronLeft} label="Back" onClick={() => setStep(2)} />
                                            <IconButton
                                                icon={Sparkles}
                                                label={loading ? "Synthesizing Batch..." : "Execute Magic Generation"}
                                                primary
                                                loading={loading}
                                                disabled={!formData.description}
                                                onClick={handleGenerate}
                                            />
                                        </div>
                                    </div>
                                )}

                                {step === 4 && (
                                    <div className="space-y-12">
                                        <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                                            <header className="space-y-4">
                                                <div className="flex items-center gap-3 text-green-400 font-black text-[11px] uppercase tracking-[0.2em]">
                                                    <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
                                                    Synthesis Success
                                                </div>
                                                <h2 className="text-5xl font-bold text-white tracking-tight">Your High-Yield <br /><span className="text-zinc-500 italic">Creative Batch</span></h2>
                                                <p className="text-zinc-500 max-w-lg text-lg">We have engineered 6 specific visual hooks optimized for your <b>{formData.stage}</b> strategy.</p>
                                            </header>
                                            <div className="w-full flex">
                                            <IconButton icon={Download} label="Download Batch (.ZIP)" primary />
                                        </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, scale: 0.95 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                                    className="group relative aspect-[9/16] bg-zinc-900 rounded-[48px] overflow-hidden border border-white/5 ring-1 ring-white/0 hover:ring-blue-500/50 transition-all duration-700"
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-40 group-hover:opacity-80 transition-opacity duration-700" />
                                                    <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl scale-90" />

                                                    <div className="absolute bottom-10 left-10 right-10 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-[0.16,1,0.3,1]">
                                                        <div className="text-[10px] font-black uppercase text-blue-400 mb-2 tracking-widest">Hook Variant 0{i}</div>
                                                        <h4 className="text-white font-bold text-xl mb-6 leading-tight">Conversion Focus: {i % 2 === 0 ? 'Urgency' : 'Social Proof'}</h4>
                                                        <div className="flex gap-3">
                                                            <button className="flex-1 py-4 bg-white text-black rounded-[20px] text-[11px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all duration-500">Export</button>
                                                            <button className="p-4 bg-zinc-900/80 backdrop-blur-md text-white rounded-[20px] border border-white/10 hover:bg-zinc-800 transition-all"><Sparkles size={18} /></button>
                                                        </div>
                                                    </div>

                                                    <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-zinc-800 group-hover:text-blue-900/30 transition-colors duration-700">
                                                        <ImageIcon size={64} strokeWidth={1} />
                                                        <span className="text-xs font-black uppercase tracking-[0.4em]">Asset Preview</span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>

                                        <div className="pt-12 flex justify-between border-t border-white/5 mt-12">
                                            <IconButton icon={ChevronLeft} label="Previous" onClick={() => setStep(3)} />
                                            <IconButton icon={Zap} label="Re-Generate" onClick={() => setStep(1)} />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <aside className="w-full lg:w-[320px] shrink-0">
                                <div className="sticky top-44 space-y-6">
                                    <div className="p-8 rounded-[40px] bg-blue-600/5 border border-blue-500/10 backdrop-blur-3xl relative overflow-hidden group">
                                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />
                                        <div className="flex items-center gap-3 text-blue-400 mb-6">
                                            <div className="p-2 bg-blue-400/10 rounded-xl">
                                                <Wand2 size={18} />
                                            </div>
                                            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Strategist Guidance</span>
                                        </div>
                                        <p className="text-[15px] text-zinc-300 leading-relaxed font-medium italic">
                                            {step === 1 && "Start with 'Testing Stage' if this is a fresh launch. It builds a baseline for your AI learning model."}
                                            {step === 2 && "92% of top-performing DTC brands are shifting 70% of spend into Native Story formats this year."}
                                            {step === 3 && "Vivid adjectives like 'Matte', 'Volcanic', or 'Organic' help the AI refine the material shaders more accurately."}
                                            {step === 4 && "Batch generated. I've optimized colors for thumb-stop behavior on OLED mobile screens."}
                                        </p>
                                    </div>
                                    <div className="p-6 rounded-[30px] bg-zinc-900/30 border border-white/5">
                                        <div className="flex items-center gap-3 mb-4">
                                            <Info size={14} className="text-zinc-600" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">Phase Overview</span>
                                        </div>
                                        <div className="space-y-3">
                                            {STEPS.map((s) => (
                                                <div key={s.id} className="flex items-center justify-between">
                                                    <span className={`text-[11px] font-bold ${step >= s.id ? 'text-zinc-300' : 'text-zinc-700'}`}>{s.label}</span>
                                                    {step > s.id ? <CheckCircle2 size={12} className="text-blue-500" /> : <div className={`w-1.5 h-1.5 rounded-full ${step === s.id ? 'bg-blue-500 shadow-[0_0_8px_#2563EB]' : 'bg-zinc-800'}`} />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}